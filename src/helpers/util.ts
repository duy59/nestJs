const bcrypt = require('bcrypt');
const saltRounds = 10;

export const hashPasswordHelper = async (plainPassword: string) => {
    try {
        return await bcrypt.hash(plainPassword, saltRounds);
    } catch (error) {
        console.log('===> Lỗi khi hash password:', error);
        throw error;
    }
}

export const comparePasswordHelper = async(plainPassword: string, hashPassword : string) => {
    try {
        // Kiểm tra input trước
        if (!plainPassword || !hashPassword) {
            console.log('===> Thiếu plainPassword hoặc hashPassword');
            return false;
        }
        
        const isMatch = await bcrypt.compare(plainPassword, hashPassword);
        
        return isMatch;
    } catch (error) {
        console.log('===> Lỗi khi compare password:', error);
        return false; // Trả về false thay vì throw error
    }
}