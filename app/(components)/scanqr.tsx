import { Feather } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useRef } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { QR_APP_TAG } from "./MyQRSheet";

export default function ScanQR() {
  const [permission, requestPermission] = useCameraPermissions();
  const handled = useRef(false);

  const onScan = ({ data }: { data: string }) => {
    if (handled.current) return;
    handled.current = true;

    try {
      const parsed = JSON.parse(data);

      if (parsed.t !== QR_APP_TAG || !parsed.accountNumber) {
        throw new Error("invalid");
      }

      router.replace({
        pathname: "/(components)/sendmoney",
        params: {
          accountNumber: String(parsed.accountNumber),
          accountName: String(parsed.accountName ?? ""),
        },
      });
    } catch {
      Alert.alert("Invalid QR code", "This isn't a valid account QR code.", [
        { text: "Try again", onPress: () => (handled.current = false) },
      ]);
    }
  };

  if (!permission) return <View style={s.screen} />;

  if (!permission.granted) {
    return (
      <View style={[s.screen, s.center]}>
        <Text style={s.msg}>We need camera access to scan QR codes.</Text>

        <TouchableOpacity style={s.btn} onPress={requestPermission}>
          <Text style={s.btnText}>Allow camera</Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Text style={s.backText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={s.screen}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={onScan}
      />

      <View style={s.frameWrap} pointerEvents="none">
        <View style={s.frame} />
        <Text style={s.hint}>Point the camera at a QR code</Text>
      </View>

      <TouchableOpacity style={s.close} onPress={() => router.back()}>
        <Feather name="x" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#000" },
  center: { alignItems: "center", justifyContent: "center", padding: 30 },
  msg: { color: "#fff", fontSize: 14, textAlign: "center", marginBottom: 18 },
  btn: {
    backgroundColor: "#3F58F7",
    borderRadius: 14,
    paddingHorizontal: 22,
    paddingVertical: 13,
  },
  btnText: { color: "#fff", fontWeight: "700" },
  backBtn: { paddingVertical: 16 },
  backText: { color: "#94A3B8", fontWeight: "600" },
  frameWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  frame: {
    width: 250,
    height: 250,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: "#fff",
  },
  hint: { color: "#fff", marginTop: 20, fontSize: 13, fontWeight: "600" },
  close: {
    position: "absolute",
    top: 56,
    right: 22,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
});
