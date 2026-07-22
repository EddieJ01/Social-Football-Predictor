import { useState } from "react";

interface JoinGroupProps {
    onClose: () => void
    onSubmit: (code: string) => Promise<void>
}

function JoinGroup({ onClose, onSubmit }: JoinGroupProps) {
    const [code, setCode] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(code);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2 className="text-xl text-gray-300 font-bold mb-4">Join a Group</h2>
            <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter invite code"
                required
                className="w-full h-12 mb-4 rounded-lg bg-surface border border-border text-white pl-2 text-sm focus:border-secondary outline-none"
            />
            <div className="flex gap-2">
                <button
                    type="submit"
                    className="h-10 px-4 bg-secondary rounded-lg font-semibold text-black"
                >
                    Join
                </button>
                <button
                    type="button"
                    onClick={onClose}
                    className="h-10 px-4 bg-transparent border border-border rounded-lg text-gray-300"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default JoinGroup;