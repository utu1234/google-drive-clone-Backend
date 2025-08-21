// backend/src/controllers/fileController.js
import { supabase } from '../config/supabase.js';
import { logActivity } from '../utils/logger.js';
import { v4 as uuidv4 } from 'uuid';

// Upload File
export const uploadFile = async (req, res) => {
    const owner_id = req.user.id;
    const folder_id = req.body.folder_id || null;
    if (!req.files || req.files.length === 0) return res.status(400).json({ error: 'No files uploaded' });

    const results = [];

    for (const file of req.files) {
        const key = `${uuidv4()}_${file.originalname}`;
        const { data, error } = await supabase.storage.from(process.env.SUPABASE_STORAGE_BUCKET).upload(key, file.buffer);

        if (error) return res.status(500).json({ error: error.message });

        // Insert file record
        const { data: fileData, error: insertError } = await supabase.from('files').insert([{
            name: file.originalname,
            mime_type: file.mimetype,
            size_bytes: file.size,
            storage_key: key,
            owner_id,
            folder_id,
        }]).select();

        if (insertError) return res.status(500).json({ error: insertError.message });

        await logActivity(supabase, { actor_id: owner_id, action: 'upload', resource_type: 'file', resource_id: fileData[0].id });

        results.push(fileData[0]);
    }

    res.json({ uploaded: results });
};

// Download File (returns signed URL)
export const downloadFile = async (req, res) => {
    const file_id = req.params.id;
    const { data, error } = await supabase.from('files').select('*').eq('id', file_id).single();
    if (error || !data) return res.status(404).json({ error: 'File not found' });

    const { data: urlData } = supabase.storage.from(process.env.SUPABASE_STORAGE_BUCKET).getPublicUrl(data.storage_key);
    res.json({ file: data, url: urlData.publicUrl });
};

// Share File
export const shareFile = async (req, res) => {
    const { file_id, target_user_id, role } = req.body;
    const { data, error } = await supabase.from('file_shares').insert([{ file_id, target_user_id, role }]).select();
    if (error) return res.status(400).json({ error: error.message });

    await logActivity(supabase, { actor_id: req.user.id, action: 'share', resource_type: 'file', resource_id: file_id, context: { target_user_id, role } });
    res.json({ shared: data[0] });
};

// Create Public Link
export const createPublicLink = async (req, res) => {
    const { file_id, expires_at, password } = req.body;
    const { data, error } = await supabase.from('public_links').insert([{
        file_id,
        expires_at,
        password: password || null,
        token: uuidv4(),
    }]).select();

    if (error) return res.status(400).json({ error: error.message });

    await logActivity(supabase, { actor_id: req.user.id, action: 'create_public_link', resource_type: 'file', resource_id: file_id });
    res.json({ link: `${req.protocol}://${req.get('host')}/public/${data[0].token}` });
};
