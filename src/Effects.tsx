import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

interface EffectsProps {
    sourceId: string;
}

export function Effects({ sourceId }: EffectsProps) {
    const [message, setMessage] = useState<number>(-1);

    useEffect(() => {
        setMessage(-1);

        const callback = (newMessage: number) => {
            setMessage(newMessage);
        };

        subscribe(sourceId, callback);

        return () => {
            unsubscribe(sourceId, callback);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {message}
        </div>
    );
}

export default Effects;
