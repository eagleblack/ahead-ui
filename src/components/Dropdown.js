import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet } from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const Dropdown = ({ label, value, options, onSelect, colors, navigation, targetScreen }) => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ marginTop: 16 }}>
      {/* Row with label and selection */}
      <View style={styles.row}>
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
        <TouchableOpacity
          style={[styles.dropdown, { borderBottomColor: colors.primary }]}
          onPress={() => setVisible(true)}
        >
          <Text style={{ color: colors.text }}>
            {value || "___________"}
          </Text>
          <MaterialCommunityIcons name="chevron-down" size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Modal with options */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setVisible(false)}
        >
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            {options.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.option}
                onPress={() => {
                  onSelect(item);
                  setVisible(false);
                  if (navigation && targetScreen) {
                    navigation.navigate(targetScreen);
                  }
                }}
              >
                <Text style={{ color: colors.text }}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  label: {
    fontSize: 16,
    width: 140, // fixed width for all labels
    marginRight: 10,
  },
  dropdown: {
    flex: 1,
    borderBottomWidth: 1,
    paddingVertical: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    padding: 24,
  },
  modalContent: {
    borderRadius: 8,
    padding: 16,
  },
  option: {
    paddingVertical: 12,
  },
});

export default Dropdown;
