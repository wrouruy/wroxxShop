import { create } from 'zustand';

const useUserInfo = create((set) => ({
    username: 'Guest',
    passwordUser: null,
    setUsername: (newUsername) => set({ username: newUsername }),
    setPasswordUser: (newPassword) => set({ passwordUser: newPassword }),
}));

export default useUserInfo;