import { useState, useEffect } from 'react';
import { getAuth } from 'firebase/auth';
import { onChangeUser, USER_UPDATED_EVENT } from '../firebase/auth';

const useUser = () => {
    const [user, setUser] = useState({});
    
    useEffect(() => {
        onChangeUser(setUser);

        const refresh = () => setUser({ ...getAuth().currentUser });
        window.addEventListener(USER_UPDATED_EVENT, refresh);
        return () => window.removeEventListener(USER_UPDATED_EVENT, refresh);
    }, []);

    return user;
};

export default useUser;