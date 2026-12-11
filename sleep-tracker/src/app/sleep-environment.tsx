import { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

// Manages camera access and captures photos of the sleeping environment
export default function SleepEnvironmentScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  const [photo, setPhoto] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [error, setError] = useState("");

  // Manage camera initialization and retry attempts
  const [cameraKey, setCameraKey] = useState(0);
  const [cameraFailed, setCameraFailed] = useState(false);

  // Request permission to access the device camera
  const handlePermission = async () => {
    try {
      setError("");
      const result = await requestPermission();

      if (!result.granted) {
        setError("Camera permission was denied.");
      }
    } catch {
      setError("Unable to request camera permission.");
    }
  };

  // Capture a photo using the device camera
  const takePhoto = async () => {
    if (!cameraRef.current || !cameraReady || capturing) {
      return;
    }

    try {
      setError("");
      setCapturing(true);

      const result = await cameraRef.current.takePictureAsync();

      if (result?.uri) {
        setPhoto(result.uri);
        setCameraReady(false);
      } else {
        setError("No photo was captured. Please try again.");
      }
    } catch {
    // Reset camera readiness and allow the user to retry
      setCameraReady(false);
      setCameraFailed(true);
      setError("Unable to capture a photo. Check camera access and try again.");
    } finally {
      setCapturing(false);
    }
  };

  // Remove the captured photo and return to the camera
  const removePhoto = () => {
    setPhoto(null);
    setCameraReady(false);
    setError("");
  };

  // FIX: Reset the camera state and attempt to initialize it again
  const retryCamera = () => {
    setError("");
    setCameraReady(false);
    setCameraFailed(false);
    setCameraKey((previousKey) => previousKey + 1);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sleep Environment</Text>

      <Text style={styles.description}>
        Capture a photo of your sleeping environment to document
        bedroom lighting, room setup, and other conditions that
        may affect your sleep experience.
      </Text>
        
        {/* Explain privacy considerations and camera limitations */}
      <View style={styles.privacyBox}>
        <Text style={styles.privacyTitle}>
          Privacy and Limitations
        </Text>

        <Text style={styles.privacyText}>
          Captured photos are displayed temporarily and are not
          uploaded to the backend. Avoid capturing personal or
          sensitive information.
        </Text>

        <Text style={styles.privacyText}>
          Removing a photo clears it from the screen, but temporary
          image files may remain in the device cache.
        </Text>

        <Text style={styles.privacyText}>
          Photos provide additional context about your sleeping
          environment but do not measure sleep quality or provide
          medical assessments.
        </Text>
      </View>

      {/* Display permission loading status */}
      {!permission && (
        <Text>Checking camera permission...</Text>
      )}

      {/* Request camera permission */}
      {permission && !permission.granted && (
        <View>
          <Text style={styles.message}>
            Camera permission is required to capture a photo
            of your sleeping environment.
          </Text>

          {permission.canAskAgain ? (
            <TouchableOpacity
              style={styles.button}
              onPress={handlePermission}
            >
              <Text style={styles.buttonText}>
                Allow Camera Access
              </Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.message}>
              Camera access is denied. Enable camera permission
              in your device or browser settings.
            </Text>
          )}
        </View>
      )}

      {/* Display the camera when permission is granted */}
      {permission?.granted && !photo && (
        <View>
          <CameraView
            key={cameraKey}
            ref={cameraRef}
            style={styles.camera}
            facing="back"
            onCameraReady={() => {
                setCameraReady(true);
                setCameraFailed(false);
                setError("");

                }}
            onMountError={() => { 
              setCameraReady(false);
              setCameraFailed(true);
              setError("Unable to start the camera. Check camera access and try again.");
            }}
          />

            {/* Display a loading message while the camera initializes */}
            {!cameraReady && !error && (
                <Text style={styles.loadingMessage}>
                    Preparing camera. Please wait...
                </Text>
            )}
          <TouchableOpacity
            style={[
              styles.button,
              (!cameraReady || capturing) && styles.disabledButton,
            ]}
            onPress={takePhoto}
            disabled={!cameraReady || capturing}
          >
            <Text style={styles.buttonText}>
              {capturing ? "Capturing..." : "Capture Photo"}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Display the captured photo */}
      {photo && (
        <View>
          <Image
            source={{ uri: photo }}
            style={styles.photo}
          />

          <Text style={styles.success}>
            Sleep environment photo captured successfully.
          </Text>

          {/* Remove the captured photo */}
          <TouchableOpacity
            style={styles.removeButton}
            onPress={removePhoto}
          >
            <Text style={styles.buttonText}>
              Remove Photo
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Display camera-related errors */}
      {error !== "" && (
        <Text style={styles.error}>{error}</Text>
      )}

      {/* NEW: Allow the user to retry when camera initialization fails */}
      {cameraFailed && permission?.granted && !photo && (
        <TouchableOpacity
          style={styles.button}
          onPress={retryCamera}
        >
          <Text style={styles.buttonText}>
            Retry Camera
          </Text>
        </TouchableOpacity>
      )}
 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#FFFFFF",
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555555",
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    color: "#555555",
    marginBottom: 15,
  },
  camera: {
    width: "100%",
    height: 350,
    minHeight: 350,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 20,
  },
  photo: {
    width: "100%",
    height: 350,
    borderRadius: 12,
    marginBottom: 20,
    resizeMode: "contain",
    backgroundColor: "#F0F4F8",
  },
  button: {
    backgroundColor: "#4169A1",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  disabledButton: {
    opacity: 0.5,
  },
  removeButton: {
    backgroundColor: "#C0392B",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  success: {
    color: "green",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 15,
  },
  error: {
    color: "red",
    backgroundColor: "#FEE2E2",
    fontSize: 14,
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 15,
  },
  privacyBox: {
    backgroundColor: "#F0F4F8",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  privacyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  privacyText: {
    fontSize: 14,
    color: "#555555",
    lineHeight: 20,
    marginBottom: 8,
  },
  // NEW: Styling for the camera loading message
  loadingMessage: {
    fontSize: 14,
    color: "#555555",
    textAlign: "center",
    marginBottom: 15,
  },
});