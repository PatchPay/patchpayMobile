import { Feather } from "@expo/vector-icons";
import {
    Modal,
    Platform,
    Pressable,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";

type Props = {
  visible: boolean;
  onClose: () => void;
  accountNumber: string;
  accountName: string;
  currency: string;
};

export const QR_APP_TAG = "wallet_account_v1";

export default function MyQRSheet({
  visible,
  onClose,
  accountNumber,
  accountName,
  currency,
}: Props) {
  const payload = JSON.stringify({
    t: QR_APP_TAG,
    accountNumber,
    accountName,
    currency,
  });

  const onShare = async () => {
    try {
      await Share.share({
        message: `Send money to ${accountName}\nAccount number: ${accountNumber}`,
      });
    } catch {}
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={s.overlay}>
        <Pressable style={s.backdrop} onPress={onClose} />

        <View style={s.sheet}>
          <View style={s.handle} />

          <Text style={s.title}>My QR code</Text>
          <Text style={s.subtitle}>
            Let someone scan this to get your account details.
          </Text>

          <View style={s.qrBox}>
            <QRCode value={payload} size={210} color="#161966" />
          </View>

          <Text style={s.name}>{accountName}</Text>
          <Text style={s.number}>{accountNumber}</Text>

          <TouchableOpacity
            style={s.shareBtn}
            onPress={onShare}
            activeOpacity={0.8}
          >
            <Feather name="share-2" size={17} color="#fff" />
            <Text style={s.shareText}>Share details</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.closeBtn} onPress={onClose}>
            <Text style={s.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "flex-end" },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15,23,42,0.55)",
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 25,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 44 : 30,
    alignItems: "center",
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E8ECF4",
    marginBottom: 18,
  },
  title: { fontSize: 20, fontWeight: "800", color: "#0F172A" },
  subtitle: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 22,
  },
  qrBox: {
    padding: 18,
    backgroundColor: "#fff",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E8ECF4",
  },
  name: { fontSize: 16, fontWeight: "700", color: "#0F172A", marginTop: 20 },
  number: {
    fontSize: 15,
    color: "#3F58F7",
    fontWeight: "700",
    letterSpacing: 1,
    marginTop: 5,
  },
  shareBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#3F58F7",
    borderRadius: 15,
    paddingVertical: 15,
    alignSelf: "stretch",
    marginTop: 24,
  },
  shareText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  closeBtn: { paddingVertical: 14 },
  closeText: { color: "#64748B", fontSize: 13, fontWeight: "600" },
});
