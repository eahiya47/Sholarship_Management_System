import API from './api';

export const getMyNotifications = async () => {
    const response = await API.get('/notifications/my');
    return response.data;
};

export const markNotificationAsRead = async (id) => {
    const response = await API.put(`/notifications/read/${id}`);
    return response.data;
};
