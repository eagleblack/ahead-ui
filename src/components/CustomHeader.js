// components/CustomHeader.js
import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import Feather from "react-native-vector-icons/Feather";
import { useTheme } from "../context/ThemeContext";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";

const CustomHeader = ({ activeTab, setActiveTab }) => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { user: userData } = useSelector((state) => state.user);
const DUMMY_PROFILE_PIC = "https://randomuser.me/api/portraits/men/75.jpg";
  return (
    <View style={[styles.header]}>
      {/* Left: Avatar -> open drawer */}
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
      
                 <View     style={styles.avatar}>
    <Text style={{color:'white',fontSize:18,fontWeight:900}}>A</Text>
                 </View>
      </TouchableOpacity>

      {/* Center */}
      <View style={styles.headerCenter}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Ahead</Text>
       <View style={styles.subTabs}>
  {["Post", "News"].map((tab, index) => (
    <React.Fragment key={tab}>
      <TouchableOpacity
        onPress={() => setActiveTab(tab)}
        style={[
          styles.subTabButton,
          activeTab === tab && {
            borderBottomWidth: 2,
            borderBottomColor: colors.primary,
          },
        ]}
      >
        <Text
          style={[
            styles.subTabText,
            {
              color:
                activeTab === tab
                  ? colors.primary
                  : colors.textSecondary,
            },
          ]}
        >
          {tab}
        </Text>
      </TouchableOpacity>

      {/* Add vertical line except after the last tab */}
      {index < 1 && <View style={[styles.verticalLine, { backgroundColor: colors.textSecondary }]} />}
    </React.Fragment>
  ))}
</View>

      </View>

      {/* Right */}
      <TouchableOpacity style={styles.headerRight} onPress={()=>{navigation.navigate('ChatScreen')}}>
        <Feather
          name="message-circle"
          size={22}
          color={colors.text}
          style={{ marginRight: 16 }}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatar: { width: 36, height: 36, borderRadius: 18,backgroundColor:'pink',alignItems:'center',justifyContent:'center' },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  headerRight: { flexDirection: "row", alignItems: "center" },
  subTabs: { flexDirection: "row", marginTop:5},
  subTabButton: { marginHorizontal: 12, paddingBottom: 4 },
  subTabText: { fontSize: 14, fontWeight: "600" },
  verticalLine: {
  width: 1,
  height: 20,
  alignSelf: "center",
  marginHorizontal: 8,
},

});

export default CustomHeader;
