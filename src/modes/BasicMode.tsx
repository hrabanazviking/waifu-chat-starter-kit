import React from 'react';
import { motion } from 'framer-motion';
import { LiveKitAvatarSession } from '@zeroweight/react';


const BasicMode: React.FC = () => {
  return (
    <div className="waifu-container">
      <div className="anime-diag-lines" />
      <h1 className="waifu-header">Waifu AI Chat</h1>

      <motion.div
        className="summon-area"
        drag
        dragMomentum={true}
        whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
        style={{ cursor: 'grab' }}
      >
        <LiveKitAvatarSession
          avatarId="your-avatar-id"
          apiKey="your-api-key"
          sessionDuration={120}
          inactivityTimeout={30000}
          showBorder={false}
        />
      </motion.div>
    </div>
  );
};

export default BasicMode;
