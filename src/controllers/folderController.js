// backend/src/controllers/folderController.js
import { supabase } from '../config/supabase.js';
import { logActivity } from '../utils/logger.js';

// Create Folder
export const createFolder = async (req, res) => {
    const { name, parent_id } = req.body;
    const owner_id = req.user.id;

    const { data, error } = await supabase
        .from('folders')
        .insert([{ name, parent_id, owner_id }])
        .select();
    if (error) return res.status(400).json({ error: error.message });

    await logActivity(supabase, { actor_id: owner_id, action: 'create', resource_type: 'folder', resource_id: data[0].id });
    res.json(data[0]);
};

// List All Folders
export const getFolders = async (req, res) => {
    const owner_id = req.user.id;

    const { data, error } = await supabase
        .from('folders')
        .select('*')
        .eq('owner_id', owner_id)
        .eq('is_deleted', false);

    if (error) return res.status(400).json({ error: error.message });
    res.json(data);
};

// Get Folder Contents (folders + files inside)
export const getFolderContents = async (req, res) => {
    const folder_id = req.params.id;
    const owner_id = req.user.id;

    const { data: folders, error: folderError } = await supabase
        .from('folders')
        .select('*')
        .eq('parent_id', folder_id)
        .eq('owner_id', owner_id)
        .eq('is_deleted', false);

    const { data: files, error: fileError } = await supabase
        .from('files')
        .select('*')
        .eq('folder_id', folder_id)
        .eq('owner_id', owner_id)
        .eq('is_deleted', false);

    if (folderError || fileError) return res.status(400).json({ error: folderError?.message || fileError?.message });
    res.json({ folders, files });
};

// Update Folder
export const updateFolder = async (req, res) => {
    const folder_id = req.params.id;
    const { name, parent_id } = req.body;

    const { data, error } = await supabase
        .from('folders')
        .update({ name, parent_id, updated_at: new Date() })
        .eq('id', folder_id)
        .select();
    if (error) return res.status(400).json({ error: error.message });

    res.json(data[0]);
};

// Soft Delete Folder
export const deleteFolder = async (req, res) => {
    const folder_id = req.params.id;

    const { data, error } = await supabase
        .from('folders')
        .update({ is_deleted: true })
        .eq('id', folder_id)
        .select();
    if (error) return res.status(400).json({ error: error.message });

    res.json({ message: 'Folder moved to Trash' });
};
