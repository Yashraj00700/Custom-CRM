import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';

interface RealtimeContextType {
    socket: Socket | null;
    isConnected: boolean;
}

const RealtimeContext = createContext<RealtimeContextType>({
    socket: null,
    isConnected: false,
});

export const useRealtime = () => useContext(RealtimeContext);

export const RealtimeProvider = ({ children }: { children: React.ReactNode }) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const { user } = useAuth(); // Assuming AuthContext provides user object

    useEffect(() => {
        if (user?.id) { // Use user.id from AuthContext (ensure it's exposed)
            // Connect to backend URL (make sure port is correct, likely 3000)
            const newSocket = io('http://localhost:3000');

            newSocket.on('connect', () => {
                console.log('Connected to WebSocket');
                setIsConnected(true);
                // Join user's personal room
                newSocket.emit('joinRoom', user.id);
            });

            newSocket.on('disconnect', () => {
                console.log('Disconnected from WebSocket');
                setIsConnected(false);
            });

            setSocket(newSocket);

            return () => {
                newSocket.close();
            };
        } else {
            if (socket) {
                socket.close();
                setSocket(null);
                setIsConnected(false);
            }
        }
    }, [user?.id]);

    return (
        <RealtimeContext.Provider value={{ socket, isConnected }}>
            {children}
        </RealtimeContext.Provider>
    );
};
