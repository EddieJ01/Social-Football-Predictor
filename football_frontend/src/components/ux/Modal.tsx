
import { createPortal } from 'react-dom';

interface ModalProps {
    onClose: (() => void);
    children: React.ReactNode;
}

export function Modal({ onClose, children }: ModalProps) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            onClick={onClose}
        >
            <div
                className="bg-surface rounded-lg p-6 w-full max-w-md mx-4"
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>
    );
}


interface ConfirmationModalProps {
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    isConfirming: boolean;
}

export function ConfirmationModal({
    message,
    onConfirm,
    onCancel,
    isConfirming,
}: ConfirmationModalProps) {
    return createPortal(
        <div
            className="fixed inset-0 flex items-center justify-center bg-black/50"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-message"
        >
            <div className="bg-surface p-16 text-red-500 text-center text-2xl border-2 rounded-2xl">
                <p id="modal-message">{message}</p>
                <button className='m-4 p-4 text-red-500' onClick={onConfirm} disabled={isConfirming}>
                    {isConfirming ? 'Deleting...' : 'Confirm'}
                </button>
                <button className='m-4 p-4 text-white ' onClick={onCancel} disabled={isConfirming}>
                    Cancel
                </button>
            </div>
        </div>,
        document.body
    );
}


