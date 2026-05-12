import {useState} from "react";
import {View, Text, FlatList, TextInput, Pressable, Switch, SafeAreaView, StyleSheet, useColorScheme, useWindowDimensions} from "react-native";
import {useRouter} from "expo-router";

const NOTES = [
  {id:"1", title:"Grocery List", content:"Milk, eggs, bread, butter and some fruits", date:"May 10"},
  {id:"2", title:"Meeting Notes", content:"Discuss Q2 roadmap and finalize the sprint goals", date:"May 9"},
  {id:"3", title:"Ideas", content:"Build a habit tracker, read more books, learn guitar", date:"May 8"},
  {id:"4", title:"Travel Plans", content:"Book flights for June trip, check hotel availability", date:"May 7"},
  {id:"5", title:"Book Recommendations", content:"Atomic Habits, Deep Work, The Alchemist", date:"May 6"},
  {id:"6", title:"Random Thoughts", content:"Life is short. Do things that actually matter to you.", date:"May 5"},
];

export default function NotesScreen() {
  const scheme = useColorScheme();
  const [dark, setDark] = useState(scheme === "dark");
  const [search, setSearch] = useState("");
  const router = useRouter();
  const {width} = useWindowDimensions();

  const isDark = dark;
  const bg = isDark ? "#111" : "#f5f5f5";
  const card = isDark ? "#1e1e1e" : "#fff";
  const txt = isDark ? "#f0f0f0" : "#1a1a1a";
  const sub = isDark ? "#999" : "#666";
  const border = isDark ? "#2a2a2a" : "#e0e0e0";
  const inputBg = isDark ? "#1e1e1e" : "#fff";

  const filtered = NOTES.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const cardStyle = StyleSheet.flatten([styles.card, {backgroundColor: card, borderColor: border, width: width > 600 ? "48%" : "100%"}]);

  return (
    <SafeAreaView style={[styles.safe, {backgroundColor: bg}]}>
      <View style={styles.header}>
        <Text style={[styles.heading, {color: txt}]}>My Notes</Text>
        <View style={styles.toggle}>
          <Text style={{color: sub, fontSize: 13}}>{isDark ? "Dark" : "Light"}</Text>
          <Switch value={isDark} onValueChange={v => setDark(v)} trackColor={{false:"#ccc", true:"#555"}} thumbColor={isDark ? "#fff" : "#fff"} style={{marginLeft: 6}} />
        </View>
      </View>

      <View style={[styles.searchWrap, {backgroundColor: inputBg, borderColor: border}]}>
        <TextInput
          style={[styles.searchInput, {color: txt}]}
          placeholder="Search notes..."
          placeholderTextColor={sub}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        numColumns={width > 600 ? 2 : 1}
        key={width > 600 ? "two" : "one"}
        columnWrapperStyle={width > 600 ? {gap: 12} : undefined}
        renderItem={({item}) => (
          <Pressable onPress={() => router.push("/editor")} style={({pressed}) => [cardStyle, pressed ? {opacity: 0.7} : {}]}>
            <View style={styles.cardTop}>
              <Text style={[styles.noteTitle, {color: txt}]} numberOfLines={1}>{item.title}</Text>
              <Text style={[styles.noteDate, {color: sub}]}>{item.date}</Text>
            </View>
            <Text style={[styles.noteContent, {color: sub}]} numberOfLines={2}>{item.content}</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={[styles.empty, {color: sub}]}>No notes found.</Text>}
      />

      <Pressable onPress={() => router.push("/editor")} style={({pressed}) => [styles.fab, {opacity: pressed ? 0.8 : 1}]}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {flex:1},
  header: {flexDirection:"row", justifyContent:"space-between", alignItems:"center", paddingHorizontal:20, paddingTop:16, paddingBottom:8},
  heading: {fontSize:26, fontWeight:"700"},
  toggle: {flexDirection:"row", alignItems:"center"},
  searchWrap: {marginHorizontal:20, marginBottom:12, borderRadius:10, borderWidth:1, paddingHorizontal:14, paddingVertical:2},
  searchInput: {fontSize:15, paddingVertical:8},
  list: {paddingHorizontal:20, paddingBottom:80},
  card: {borderRadius:12, borderWidth:1, padding:14, marginBottom:12},
  cardTop: {flexDirection:"row", justifyContent:"space-between", alignItems:"center", marginBottom:6},
  noteTitle: {fontSize:16, fontWeight:"600", flex:1},
  noteDate: {fontSize:12, marginLeft:8},
  noteContent: {fontSize:13, lineHeight:19},
  empty: {textAlign:"center", marginTop:40, fontSize:15},
  fab: {position:"absolute", bottom:28, right:24, backgroundColor:"#4f8ef7", width:54, height:54, borderRadius:27, justifyContent:"center", alignItems:"center"},
  fabText: {color:"#fff", fontSize:28, lineHeight:32},
});
