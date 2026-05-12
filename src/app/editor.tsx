import {useState} from "react";
import {View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform, ScrollView, ImageBackground, StyleSheet, useColorScheme, useWindowDimensions} from "react-native";
import {useRouter} from "expo-router";

const HEADER_IMG = {uri: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"};

export default function EditorScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const router = useRouter();
  const {width} = useWindowDimensions();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const bg = isDark ? "#111" : "#f5f5f5";
  const card = isDark ? "#1e1e1e" : "#fff";
  const txt = isDark ? "#f0f0f0" : "#1a1a1a";
  const sub = isDark ? "#999" : "#666";
  const border = isDark ? "#2a2a2a" : "#e0e0e0";

  const inputBase = {backgroundColor: card, color: txt, borderColor: border};

  const titleInputStyle = StyleSheet.compose(styles.titleInput, inputBase);
  const bodyInputStyle = StyleSheet.compose(styles.bodyInput, inputBase);

  return (
    <KeyboardAvoidingView style={[styles.root, {backgroundColor: bg}]} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ImageBackground source={HEADER_IMG} style={styles.headerImg} resizeMode="cover">
        <View style={styles.headerOverlay}>
          <Pressable onPress={() => router.back()} style={({pressed}) => [styles.backBtn, {opacity: pressed ? 0.6 : 1}]}>
            <Text style={styles.backTxt}>← Back</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Note Editor</Text>
        </View>
      </ImageBackground>

      <ScrollView contentContainerStyle={[styles.content, {maxWidth: width > 600 ? 600 : "100%", alignSelf:"center", width:"100%"}]} keyboardShouldPersistTaps="handled">
        <TextInput
          style={titleInputStyle}
          placeholder="Note title..."
          placeholderTextColor={sub}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={bodyInputStyle}
          placeholder="Start writing..."
          placeholderTextColor={sub}
          value={body}
          onChangeText={setBody}
          multiline
          textAlignVertical="top"
        />
        <View style={styles.actions}>
          <Pressable onPress={() => router.back()} style={({pressed}) => [styles.cancelBtn, {opacity: pressed ? 0.7 : 1, borderColor: border}]}>
            <Text style={[styles.cancelTxt, {color: sub}]}>Discard</Text>
          </Pressable>
          <Pressable onPress={() => router.back()} style={({pressed}) => [styles.saveBtn, {opacity: pressed ? 0.8 : 1}]}>
            <Text style={styles.saveTxt}>Save Note</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {flex:1},
  headerImg: {width:"100%", height:160},
  headerOverlay: {flex:1, backgroundColor:"rgba(0,0,0,0.45)", padding:20, justifyContent:"flex-end"},
  backBtn: {position:"absolute", top:16, left:16, paddingVertical:6, paddingHorizontal:12, backgroundColor:"rgba(0,0,0,0.4)", borderRadius:8},
  backTxt: {color:"#fff", fontSize:14},
  headerTitle: {color:"#fff", fontSize:22, fontWeight:"700"},
  content: {padding:20, paddingBottom:40},
  titleInput: {borderWidth:1, borderRadius:10, padding:12, fontSize:17, fontWeight:"600", marginBottom:14},
  bodyInput: {borderWidth:1, borderRadius:10, padding:12, fontSize:15, lineHeight:22, minHeight:260, marginBottom:24},
  actions: {flexDirection:"row", gap:12},
  cancelBtn: {flex:1, borderWidth:1, borderRadius:10, paddingVertical:13, alignItems:"center"},
  cancelTxt: {fontSize:15, fontWeight:"500"},
  saveBtn: {flex:1, backgroundColor:"#4f8ef7", borderRadius:10, paddingVertical:13, alignItems:"center"},
  saveTxt: {color:"#fff", fontSize:15, fontWeight:"600"},
});
