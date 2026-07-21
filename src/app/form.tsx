import { Ionicons } from '@expo/vector-icons';
import { Link, Stack } from "expo-router";
import { useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Dropdown } from 'react-native-element-dropdown';
import { RadioButton } from 'react-native-paper';
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

export default function Form() {
    const depts = [
        { label: 'Please Select Department', value: '', index: 0},
        { label: 'Civil Engineering', value: 'CE', index: 1},
        { label: 'Computer Education', value: 'CED', index: 2},
        { label: 'Electrical Engineering', value: 'EE', index: 3},
        { label: 'Mechanical Engineering', value: 'ME', index: 4},
        { label: 'Teaching Training', value: 'TT', index: 5}
    ];

    const [data, setData] = useState({
        name: "",
        gender: '',
        dept: '',
        comment: '',
        isAgree: false,
    });

    return (
        <SafeAreaView style={styles.safeArea}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.mainContainer}>
                <View style={styles.bgCircle1} />
                <View style={styles.bgCircle2} />

                <Text style={styles.pageTitle}>Profile Form</Text>

                <ScrollView 
                    style={{ flex: 1, width: '100%' }} 
                    contentContainerStyle={styles.scrollContent} 
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.glassCard}>
                        <Text style={styles.headerTitle}>User Details</Text>

                        <View style={styles.displayCard}>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Name:</Text> {data.name}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Gender:</Text> {data.gender}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Dept:</Text> {data.dept}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Comment:</Text> {data.comment}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Agree:</Text> {data.isAgree ? 'Yes' : 'No'}</Text>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Name</Text>
                            <TextInput 
                                style={styles.input}
                                value={data.name}
                                onChangeText={(text) => setData({ ...data, name: text })}
                                placeholder='Enter Your Name'
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Gender</Text>
                            <RadioButton.Group value={data.gender} onValueChange={value => setData({ ...data, gender: value })}>
                                <View style={styles.radioRow}>
                                    <View style={styles.radioItem}>
                                        <RadioButton value="Male" color="#007bff" uncheckedColor="#bce3ff" />
                                        <Text style={styles.radioText}>Male</Text>
                                    </View>
                                    <View style={styles.radioItem}>
                                        <RadioButton value="Female" color="#007bff" uncheckedColor="#bce3ff" />
                                        <Text style={styles.radioText}>Female</Text>
                                    </View>
                                </View>
                            </RadioButton.Group>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Department</Text>
                            <Dropdown 
                                style={styles.dropdown}
                                containerStyle={styles.dropdownContainer}
                                data={depts}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder="Select Department"
                                onChange={item => setData({ ...data, dept: item.value })}
                                value={data.dept}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Comment</Text>
                            <TextInput 
                                style={styles.comment}
                                multiline
                                value={data.comment}
                                onChangeText={(text) => setData({ ...data, comment: text })}
                                placeholder='Enter Your Comment'
                            />
                        </View>

                        <View style={styles.switchContainer}>
                            <Text style={styles.switchLabel}>Do you agree?</Text>
                            <Switch 
                                trackColor={{ true: '#bce3ff', false: '#e0e0e0' }}
                                thumbColor={data.isAgree ? '#007bff' : '#f4f3f4'}
                                value={data.isAgree}
                                onValueChange={(value) => setData({ ...data, isAgree: value })} 
                            />
                        </View>
                    </View>
                </ScrollView>

                <View style={styles.bottomTabBar}>
                    <Link href="/" asChild>
                        <TouchableOpacity style={styles.tabItem}>
                            <Ionicons name="home-outline" size={24} color="#555" />
                            <Text style={styles.tabText}>Home</Text>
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
                            <View style={styles.activeIconBg}>
                                <Ionicons name="document-text" size={24} color="#007bff" />
                            </View>
                            <Text style={[styles.tabText, styles.activeTabText]}>Form</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#eef7ff' },
    mainContainer: { flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 10 },
    pageTitle: { alignSelf: 'flex-start', marginLeft: '5%', fontSize: 32, fontWeight: 'bold', color: '#003366', marginBottom: 10, letterSpacing: 0.5 },
    scrollContent: { flexGrow: 1, paddingBottom: 120, alignItems: 'center' },
    bgCircle1: { position: 'absolute', top: '5%', left: '-15%', width: 250, height: 250, borderRadius: 125, backgroundColor: '#bce3ff' },
    bgCircle2: { position: 'absolute', bottom: '10%', right: '-10%', width: 300, height: 300, borderRadius: 150, backgroundColor: '#9dd2fe' },
    glassCard: { width: '90%', backgroundColor: 'rgba(255, 255, 255, 0.85)', borderRadius: 25, padding: 25, borderWidth: 1.5, borderColor: '#FFF', shadowColor: '#0055a4', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 5 },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#003366', textAlign: 'center', marginBottom: 20 },
    displayCard: { backgroundColor: '#FFF', borderRadius: 15, padding: 18, marginBottom: 25, borderWidth: 1, borderColor: '#d6eaff' },
    displayText: { fontSize: 15, color: '#555', marginBottom: 6 },
    boldBlue: { fontWeight: 'bold', color: '#007bff' },
    inputGroup: { marginBottom: 20 },
    label: { fontSize: 16, color: '#003366', fontWeight: 'bold', marginBottom: 8, paddingLeft: 5 },
    input: { height: 50, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#bce3ff', borderRadius: 12, paddingHorizontal: 15, fontSize: 15, color: '#333' },
    radioRow: { flexDirection: 'row', alignItems: 'center' },
    radioItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
    radioText: { fontSize: 15, color: '#555' },
    dropdown: { height: 50, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#bce3ff', borderRadius: 12, paddingHorizontal: 15 },
    dropdownContainer: { borderRadius: 12, borderColor: '#bce3ff' },
    comment: { height: 100, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#bce3ff', borderRadius: 12, paddingHorizontal: 15, paddingTop: 15, fontSize: 15, textAlignVertical: 'top' },
    switchContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF', padding: 15, borderRadius: 15, borderWidth: 1, borderColor: '#d6eaff', marginTop: 5 },
    switchLabel: { fontSize: 16, color: '#003366', fontWeight: '600' },
    bottomTabBar: { position: 'absolute', bottom: 35, flexDirection: 'row', width: width * 0.9, backgroundColor: 'rgba(255, 255, 255, 0.85)', borderRadius: 50, paddingVertical: 10, justifyContent: 'space-around', alignItems: 'center', borderWidth: 1, borderColor: '#FFF', elevation: 8 },
    tabItem: { alignItems: 'center', justifyContent: 'center', width: 70 },
    activeIconBg: { backgroundColor: '#e1f0ff', padding: 8, borderRadius: 15, marginBottom: 2 },
    tabText: { fontSize: 12, color: '#666', marginTop: 4, fontWeight: '500' },
    activeTabText: { color: '#007bff', fontWeight: 'bold' },
});