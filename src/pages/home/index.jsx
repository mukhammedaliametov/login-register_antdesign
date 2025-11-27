import React from 'react';

const Home = () => {
    const logout = () => {
        localStorage.removeItem("isLogged");
    }
    return (
        <div className='text-center flex items-center w-full justify-center h-screen'>
            <p>Are are logged in!</p>
        </div>
    );
};

export default Home;