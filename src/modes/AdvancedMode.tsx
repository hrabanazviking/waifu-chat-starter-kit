import React from "react";
import { LiveKitRoom } from "@livekit/components-react";
import { Mic, MicOff, Volume2, VolumeX, Power, Activity, Loader2 } from "lucide-react";
import { motion } from 'framer-motion';

import { useAvatarSession, LiveKitAvatarProvider } from "@zeroweight/react";
import "./AdvancedMode.css";

const AdvancedMode: React.FC = () => {
  const session = useAvatarSession({
    avatarId: "your-avatar-id",
    apiKey: "your-api-key",
    turnOffMicWhenAISpeaking: true,
  });

  const {
    token,
    isConnected,
    isConnecting,
    isEngineReady,
    isLoadingActions,
    micMuted,
    volume,
    timeRemaining,
    connect,
    disconnect,
    toggleMic,
    startSessionTimer,
  } = session;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleToggleVolume = () => {
    session.setVolume(session.volume > 0 ? 0 : 1);
  };

  const handleToogleCharacter = () => {
    const randomVal = Math.random();

    if (randomVal < 0.3) {
      session.runAction("embarrassed")
    } else if (randomVal < 0.6) {
      session.runAction("dance")
    } else {
      session.runAction("wave_hand")
    }
  }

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
        <div className="adv-card-wrapper w-full mx-auto" >
          {/* Inner Content */}
          <div className="adv-card-inner">
            <div className="adv-card-content">
              {/* Header / Status */}
              <div className="adv-header">
                {isConnected && (
                  <div className={`adv-timer ${timeRemaining <= 30 ? "danger" : timeRemaining <= 60 ? "warning" : "normal"}`}>
                    <span className={`adv-timer-dot ${timeRemaining <= 30 ? "adv-pulse" : ""}`} />
                    {formatTime(timeRemaining)}
                  </div>
                )}
              </div>

              {/* Avatar Canvas */}
              <div className="adv-canvas-wrapper">
                <div
                  ref={session.containerRef}
                  id="avatar-container"
                  className="adv-canvas-container"
                  onClick={handleToogleCharacter}
                >
                  {/* Canvas is injected here by the renderer */}
                  {!isEngineReady && (
                    <div className="adv-loader-overlay">
                      <Loader2 className="adv-loader-icon adv-spin" />
                    </div>
                  )}
                </div>
              </div>

              {/* Controls Footer */}
              <div className="adv-controls-footer">
                <div className="adv-controls-grid">
                  {/* Mic Toggle */}
                  <button
                    type="button"
                    onClick={toggleMic}
                    className={`adv-btn-icon ${micMuted ? "muted" : "unmuted"}`}
                    title={micMuted ? "Unmute mic" : "Mute mic"}
                  >
                    {micMuted ? <MicOff className="adv-icon" /> : <Mic className="adv-icon" />}
                  </button>

                  {/* Main Connect Button */}
                  <button
                    type="button"
                    onClick={isConnected ? disconnect : connect}
                    disabled={isConnecting}
                    className={`adv-btn-main ${isConnected ? "disconnect" : "connect"}`}
                  >
                    {isConnecting ? (
                      <>
                        <Loader2 className="adv-icon-small adv-spin" />
                        <span className="adv-btn-text">Connecting...</span>
                      </>
                    ) : isConnected ? (
                      <>
                        <Power className="adv-icon-small" />
                        <span className="adv-btn-text">End Session</span>
                      </>
                    ) : (
                      <>
                        <Activity className="adv-icon-small" />
                        <span className="adv-btn-text">Talk to Zera</span>
                      </>
                    )}
                  </button>

                  {/* Volume Toggle */}
                  {isConnected && (
                    <button
                      onClick={handleToggleVolume}
                      className="adv-btn-icon unmuted"
                      type="button"
                    >
                      {volume > 0 ? (
                        <Volume2 className="adv-icon" />
                      ) : (
                        <VolumeX className="adv-icon" />
                      )}
                    </button>
                  )}
                  {!isConnected && (
                    <div className="adv-btn-placeholder" />
                  )}
                </div>

                {/* Status Text */}
                <div className="adv-status-label">
                  {isEngineReady
                    ? ""
                    : "Initializing Neural Engine..."}
                  {isLoadingActions && " • Loading Actions"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="adv-hidden">
        {/* LiveKit Room */}
        {token && session.livekitUrl && (
          <LiveKitRoom
            serverUrl={session.livekitUrl}
            token={token}
            connect={true}
            video={false}
            audio={true}
            onConnected={() => {
              session.markConnected();
              startSessionTimer();
            }}
            onDisconnected={disconnect}
          >
            <LiveKitAvatarProvider session={session} />
          </LiveKitRoom>
        )}
      </div>
    </div>
  );
};

export default AdvancedMode;
