// backend/src/utils/logger.js
export const logActivity = async (supabase, { actor_id, action, resource_type, resource_id, context }) => {
    const { data, error } = await supabase.from('activities').insert([{
        actor_id,
        action,
        resource_type,
        resource_id,
        context: JSON.stringify(context),
    }]);
    if (error) console.error('Activity log error:', error.message);
    return data;
};
