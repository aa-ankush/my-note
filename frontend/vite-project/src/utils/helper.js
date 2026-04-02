export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const getInitials = (name) => {
    if (!name) return "";
    const words = name.split(" ");
    let initials = "";
   for (let i = 0; i < Math.min(2, words.length); i++) {
        if (words[i].length > 0) {
            initials += words[i][0].toUpperCase();
        }
   }
   return initials.toUpperCase();
};