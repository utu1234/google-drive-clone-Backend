// backend/src/controllers/userController.js
import { supabase } from '../config/supabase.js';

// Get Profile
export const getProfile = async (req, res) => {
    const { data, error } = await supabase.from('users').select('*').eq('id', req.user.id).single();
    if (error) return res.status(404).json({ error: 'User not found' });
    res.json(data);
};

// Usage Stats (dashboard)
export const getUsageStats = async (req, res) => {
    const owner_id = req.user.id;

    const { data: files } = await supabase.from('files').select('id,size_bytes').eq('owner_id', owner_id);
    const totalFiles = files.length;
    const totalSize = files.reduce((acc, f) => acc + f.size_bytes, 0);

    const { data: folders } = await supabase.from('folders').select('id').eq('owner_id', owner_id);
    const totalFolders = folders.length;

    res.json({
        totalFiles,
        totalFolders,
        totalSize,
    });
};
