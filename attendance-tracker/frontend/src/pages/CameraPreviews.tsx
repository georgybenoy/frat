// src/pages/CameraPreviews.tsx

import React, { useRef, useEffect, useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Play, Square, Camera } from 'lucide-react';

// NEW: We've added deviceId to the props
interface CameraFeedProps {
  title: string;
  description: string;
  deviceId?: string; // It's optional so the component doesn't break if no ID is passed
}

const CameraFeed: React.FC<CameraFeedProps> = ({ title, description, deviceId }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = async () => {
    // NEW: If there's no deviceId, we can't start the camera.
    if (!deviceId) {
      alert('No camera device selected for this feed.');
      return;
    }

    try {
      // NEW: We build a constraints object to request the SPECIFIC camera.
      const constraints: MediaStreamConstraints = {
        audio: false,
        video: {
          deviceId: { exact: deviceId }
        }
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setIsActive(true);
      }
    } catch (error) {
      console.error('Error accessing specific camera:', error);
      alert(`Unable to access camera: ${title}. Please check permissions and ensure it's connected.`);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setIsActive(false);
    }
  };

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        <div className="flex space-x-2">
          {!isActive ? (
            <Button
              onClick={startCamera}
              size="sm"
              className="flex items-center space-x-2"
              // NEW: Disable the button if no camera is assigned to this feed
              disabled={!deviceId}
            >
              <Play className="w-4 h-4" />
              <span>Start</span>
            </Button>
          ) : (
            <Button
              onClick={stopCamera}
              variant="secondary"
              size="sm"
              className="flex items-center space-x-2"
            >
              <Square className="w-4 h-4" />
              <span>Stop</span>
            </Button>
          )}
        </div>
      </div>

      <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-video">
        {isActive ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <Camera className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-500">{deviceId ? 'Camera not active' : 'No Camera Assigned'}</p>
              <p className="text-sm text-gray-400 mt-1">
                {deviceId ? 'Click start to begin live feed' : 'Connect a camera device'}
              </p>
            </div>
          </div>
        )}
        
        {isActive && (
          <div className="absolute top-4 left-4">
            <div className="flex items-center space-x-2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm">LIVE</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export const CameraPreviews: React.FC = () => {
  // NEW: State to hold the list of available video devices
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);

  // NEW: useEffect hook to get the list of cameras when the component loads
  useEffect(() => {
    const getDevices = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cameras = devices.filter(device => device.kind === 'videoinput');
        setVideoDevices(cameras);
      } catch (error) {
        console.error("Error enumerating devices:", error);
      }
    };

    getDevices();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-medium text-gray-900 mb-2">Camera Previews</h1>
        <p className="text-gray-600">Monitor entry and exit points with live camera feeds.</p>
        {/* NEW: A small helper text to show how many cameras were found */}
        {videoDevices.length < 2 && (
          <p className="text-sm text-yellow-600 mt-2">
            Warning: Found {videoDevices.length} camera(s). At least 2 are needed for full functionality.
          </p>
        )}
      </div>

      {/* Camera Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CameraFeed
          title="Entry Camera"
          description="Monitors students entering the classroom"
          // NEW: We pass the ID of the FIRST camera in the list
          deviceId={videoDevices.length > 0 ? videoDevices[0].deviceId : undefined}
        />
        
        <CameraFeed
          title="Exit Camera"
          description="Monitors students leaving the classroom"
          // NEW: We pass the ID of the SECOND camera in the list
          deviceId={videoDevices.length > 1 ? videoDevices[1].deviceId : undefined}
        />
      </div>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-sm">i</span>
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-2">Camera Setup Instructions</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Position cameras at entry and exit points for optimal coverage</li>
              <li>• Ensure good lighting for clear facial recognition</li>
              <li>• Camera feeds are used for attendance tracking and security monitoring</li>
              <li>• Click "Start" to activate a live feed from a specific device</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};