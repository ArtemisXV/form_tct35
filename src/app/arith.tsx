import { Ionicons } from '@expo/vector-icons';
import { Link, Stack } from "expo-router";
import { useState } from 'react';
import { Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

export default function Arith() {
    const [x, setX] = useState("");
    const [y, setY] = useState("");
    const [result, setResult] = useState("0");

    const handleSwap = () => {
        const temp = x;
        setX(y);
        setY(temp);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.mainContainer}>
                <View style={styles.bgCircle1} />
                <View style={styles.bgCircle2} />

                <Text style={styles.pageTitle}>Arithmetic</Text>

                <View style={styles.glassCard}>
                    <Text style={styles.headerTitle}>Calculator</Text>

                    <View style={styles.resultBox}>
                        <Text style={styles.resultLabel}>Result</Text>
                        <Text style={styles.resultValue}>{result}</Text>
                    </View>

                    <View style={styles.inputContainer}>
                        <View style={styles.inputWrapper}>
                            <Text style={styles.inputLabel}>X</Text>
                            <TextInput 
                                style={styles.textInput}
                                value={x}
                                onChangeText={setX}
                                keyboardType="numeric"
                                placeholder="0"
                            />
                        </View>
                        
                        <TouchableOpacity style={styles.swapBtn} onPress={handleSwap}>
                            <Ionicons name="swap-horizontal" size={24} color="#007bff" />
                        </TouchableOpacity>

                        <View style={styles.inputWrapper}>
                            <Text style={styles.inputLabel}>Y</Text>
                            <TextInput 
                                style={styles.textInput}
                                value={y}
                                onChangeText={setY}
                                keyboardType="numeric"
                                placeholder="0"
                            />
                        </View>
                    </View>

                    <View style={styles.buttonGrid}>
                        <TouchableOpacity style={[styles.actionBtn, styles.btnBlue]} onPress={() => setResult(String(Number(x) + Number(y)))}>
                            <Text style={styles.btnText}>+</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionBtn, styles.btnLightBlue]} onPress={() => setResult(String(Number(x) - Number(y)))}>
                            <Text style={styles.btnText}>-</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionBtn, styles.btnCyan]} onPress={() => setResult(String(Number(x) * Number(y)))}>
                            <Text style={styles.btnText}>×</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.actionBtn, styles.btnIndigo]} onPress={() => setResult(Number(y) === 0 ? "Error" : String(Number(x) / Number(y)))}>
                            <Text style={styles.btnText}>÷</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.resetBtn} onPress={() => { setResult("0"); setX(""); setY(""); }}>
                        <Text style={styles.resetBtnText}>Reset All</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.bottomTabBar}>
                    <Link href="/" asChild>
                        <TouchableOpacity style={styles.tabItem}>
                            <Ionicons name="home-outline" size={24} color="#555" />
                            <Text style={styles.tabText}>Home</Text>
                        </TouchableOpacity>
                    </Link>

                    <Link href="/arith" asChild>
                        <TouchableOpacity style={styles.tabItem}>
                            <View style={styles.activeIconBg}>
                                <Ionicons name="calculator" size={24} color="#007bff" />
                            </View>
                            <Text style={[styles.tabText, styles.activeTabText]}>Arith</Text>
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
    )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#eef7ff' },
  mainContainer: { flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 10 },
  pageTitle: { alignSelf: 'flex-start', marginLeft: width * 0.075, fontSize: 32, fontWeight: 'bold', color: '#003366', marginBottom: 20, letterSpacing: 0.5 },
  bgCircle1: { position: 'absolute', top: '10%', left: '-10%', width: 200, height: 200, borderRadius: 100, backgroundColor: '#bce3ff' },
  bgCircle2: { position: 'absolute', bottom: '20%', right: '-10%', width: 250, height: 250, borderRadius: 125, backgroundColor: '#9dd2fe' },
  glassCard: { width: width * 0.85, backgroundColor: 'rgba(255, 255, 255, 0.85)', borderRadius: 25, padding: 25, borderWidth: 1.5, borderColor: '#FFF', shadowColor: '#0055a4', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 5 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#003366', textAlign: 'center', marginBottom: 20 },
  resultBox: { backgroundColor: '#FFF', borderRadius: 15, padding: 15, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#d6eaff' },
  resultLabel: { fontSize: 14, color: '#aaa', marginBottom: 5, fontWeight: '600', textTransform: 'uppercase' },
  resultValue: { fontSize: 32, fontWeight: 'bold', color: '#007bff' },
  inputContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 },
  inputWrapper: { width: '38%' },
  inputLabel: { fontSize: 16, color: '#888', fontWeight: 'bold', marginBottom: 8, paddingLeft: 5 },
  textInput: { height: 50, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#bce3ff', borderRadius: 12, paddingHorizontal: 10, fontSize: 18, color: '#333', textAlign: 'center' },
  swapBtn: { height: 50, width: 50, backgroundColor: '#eef7ff', borderRadius: 25, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#bce3ff' },
  buttonGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 15, gap: 10 },
  actionBtn: { width: '47%', height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  btnBlue: { backgroundColor: '#007bff' },
  btnLightBlue: { backgroundColor: '#66b2ff' },
  btnCyan: { backgroundColor: '#33ccff' },
  btnIndigo: { backgroundColor: '#5c5cFF' },
  btnText: { fontSize: 26, fontWeight: 'bold', color: '#FFF' },
  resetBtn: { height: 50, borderWidth: 1.5, borderColor: '#9dd2fe', borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  resetBtnText: { fontSize: 16, fontWeight: 'bold', color: '#007bff' },
  bottomTabBar: { position: 'absolute', bottom: 35, flexDirection: 'row', width: width * 0.9, backgroundColor: 'rgba(255, 255, 255, 0.85)', borderRadius: 50, paddingVertical: 10, justifyContent: 'space-around', alignItems: 'center', borderWidth: 1, borderColor: '#FFF', elevation: 8 },
  tabItem: { alignItems: 'center', justifyContent: 'center', width: 70 },
  activeIconBg: { backgroundColor: '#e1f0ff', padding: 8, borderRadius: 15, marginBottom: 2 },
  tabText: { fontSize: 12, color: '#666', marginTop: 4, fontWeight: '500' },
  activeTabText: { color: '#007bff', fontWeight: 'bold' },
});