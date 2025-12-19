import { createContext, useContext, useState } from 'react';
import PropTypes from 'prop-types';

const MascotContext = createContext();

export const MascotProvider = ({ children }) => {
    const [state, setState] = useState('IDLE');

    const triggerMascot = (newState) => {
        setState(newState);
    };

    return (
        <MascotContext.Provider value={{ state, triggerMascot }}>
            {children}
        </MascotContext.Provider>
    );
};

MascotProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export const useMascot = () => {
    const context = useContext(MascotContext);
    if (!context) {
        throw new Error('useMascot must be used within a MascotProvider');
    }
    return context;
};
