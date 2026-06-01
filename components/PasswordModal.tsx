/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState } from 'react';
import { useUI } from '@/lib/state';
import Modal from './Modal';

const PASSWORD = '0012';

export default function PasswordModal() {
  const { closePasswordModal, unlockSettings, toggleSidebar } = useUI();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (password === PASSWORD) {
      setError('');
      unlockSettings();
      closePasswordModal();
      toggleSidebar();
    } else {
      setError('Incorrect password.');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <Modal onClose={closePasswordModal}>
      <div className="password-modal">
        <h2>Enter Password</h2>
        <p>Enter the password to access settings.</p>
        <div className="form-field">
          <input
            id="password-input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </div>
        {error && <p className="password-error">{error}</p>}
        <div className="modal-actions">
          <button onClick={closePasswordModal} className="cancel-button">
            Cancel
          </button>
          <button onClick={handleSubmit} className="save-button">
            Unlock
          </button>
        </div>
      </div>
    </Modal>
  );
}
