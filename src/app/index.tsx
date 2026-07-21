import { Ionicons } from '@expo/vector-icons';
import { Link, Stack } from "expo-router";
import { useState } from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ headerShown: false }} />

        <View style={styles.mainContainer}>
            <View style={styles.bgCircle1} />
            <View style={styles.bgCircle2} />

            <Text style={styles.pageTitle}>Home</Text>

            <View style={styles.glassCard}>
                <Text style={styles.headerTitle}>Counter App</Text>
                
                <View style={styles.displayBox}>
                    <Text style={styles.displayLabel}>Current Count</Text>
                    <Text style={styles.displayValue}>{count}</Text>
                </View>
                
                <View style={styles.buttonRow}>
                    <TouchableOpacity style={[styles.actionBtn, styles.btnBlue]} onPress={() => setCount(count + 1)}>
                        <Text style={styles.btnText}>+</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, styles.btnLightBlue]} onPress={() => setCount(count - 1)}>
                        <Text style={styles.btnText}>-</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.resetBtn} onPress={() => setCount(0)}>
                    <Text style={styles.resetBtnText}>Reset</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomTabBar}>
                <Link href="/" asChild>
                    <TouchableOpacity style={styles.tabItem}>
                        <View style={styles.activeIconBg}>
                            <Ionicons name="home" size={24} color="#007bff" />
                        </View>
                        <Text style={[styles.tabText, styles.activeTabText]}>Home</Text>
                    </TouchableOpacity>
                </Link>

                <Link href="/arith" asChild>
                    <TouchableOpacity style={styles.tabItem}>
                        <Ionicons name="calculator-outline" size={24} color="#555" />
                        <Text style={styles.tabText}>Arith</Text>
                    </TouchableOpacity>
                </Link>

                <Link href="/form" asChild>
                    <TouchableOpacity style={styles.tabItem}>
                        <Ionicons name="document-text-outline" size={24} color="#555" />
                        <Text style={styles.tabText}>Form</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#eef7ff' },
  mainContainer: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'flex-start', 
    paddingTop: 10,
  },
  pageTitle: {
    alignSelf: 'flex-start',
    marginLeft: width * 0.075, 
    fontSize: 32,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  bgCircle1: { position: 'absolute', top: '15%', left: '-10%', width: 200, height: 200, borderRadius: 100, backgroundColor: '#bce3ff' },
  bgCircle2: { position: 'absolute', bottom: '15%', right: '-10%', width: 250, height: 250, borderRadius: 125, backgroundColor: '#9dd2fe' },
  glassCard: { width: width * 0.85, backgroundColor: 'rgba(255, 255, 255, 0.85)', borderRadius: 25, padding: 25, borderWidth: 1.5, borderColor: '#FFF', shadowColor: '#0055a4', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 5 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#003366', textAlign: 'center', marginBottom: 20 },
  displayBox: { backgroundColor: '#FFF', borderRadius: 15, padding: 20, alignItems: 'center', marginBottom: 25, borderWidth: 1, borderColor: '#d6eaff' },
  displayLabel: { fontSize: 14, color: '#aaa', marginBottom: 5, fontWeight: '600', textTransform: 'uppercase' },
  displayValue: { fontSize: 48, fontWeight: 'bold', color: '#007bff' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  actionBtn: { width: '46%', height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  btnBlue: { backgroundColor: '#007bff' },
  btnLightBlue: { backgroundColor: '#66b2ff' },
  btnText: { fontSize: 28, fontWeight: 'bold', color: '#FFF' },
  resetBtn: { height: 50, borderWidth: 1.5, borderColor: '#9dd2fe', borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  resetBtnText: { fontSize: 16, fontWeight: 'bold', color: '#007bff' },
  bottomTabBar: { position: 'absolute', bottom: 35, flexDirection: 'row', width: width * 0.9, backgroundColor: 'rgba(255, 255, 255, 0.85)', borderRadius: 50, paddingVertical: 10, justifyContent: 'space-around', alignItems: 'center', borderWidth: 1, borderColor: '#FFF', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 8 },
  tabItem: { alignItems: 'center', justifyContent: 'center', width: 70 },
  activeIconBg: { backgroundColor: '#e1f0ff', padding: 8, borderRadius: 15, marginBottom: 2 },
  tabText: { fontSize: 12, color: '#666', marginTop: 4, fontWeight: '500' },
  activeTabText: { color: '#007bff', fontWeight: 'bold' },
});