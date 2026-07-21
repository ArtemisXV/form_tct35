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
                        
                        <View style={styles.displayCard}>
                            <View style={styles.summaryHeader}>
                                <Ionicons name="finger-print-outline" size={20} color="#007bff" />
                                <Text style={styles.summaryTitle}>Live Preview</Text>
                            </View>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Name:</Text> {data.name || '-'}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Gender:</Text> {data.gender || '-'}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Dept:</Text> {data.dept || '-'}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Comment:</Text> {data.comment || '-'}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldBlue}>Agree:</Text> {data.isAgree ? 'Yes' : 'No'}</Text>
                        </View>

                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="person-outline" size={18} color="#007bff" />
                                <Text style={styles.label}>Full Name</Text>
                            </View>
                            <TextInput 
                                style={styles.modernInput}
                                value={data.name}
                                onChangeText={(text) => setData({ ...data, name: text })}
                                placeholder='Enter your full name'
                                placeholderTextColor="#999"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="people-outline" size={18} color="#007bff" />
                                <Text style={styles.label}>Gender</Text>
                            </View>
                            <View style={styles.radioRow}>
                                <TouchableOpacity 
                                    style={[styles.radioBox, data.gender === 'Male' && styles.radioBoxActive]} 
                                    onPress={() => setData({ ...data, gender: 'Male' })}
                                    activeOpacity={0.7}
                                >
                                    <RadioButton value="Male" status={data.gender === 'Male' ? 'checked' : 'unchecked'} onPress={() => setData({ ...data, gender: 'Male' })} color="#007bff" />
                                    <Text style={[styles.radioText, data.gender === 'Male' && styles.radioTextActive]}>Male</Text>
                                </TouchableOpacity>

                                <TouchableOpacity 
                                    style={[styles.radioBox, data.gender === 'Female' && styles.radioBoxActive]} 
                                    onPress={() => setData({ ...data, gender: 'Female' })}
                                    activeOpacity={0.7}
                                >
                                    <RadioButton value="Female" status={data.gender === 'Female' ? 'checked' : 'unchecked'} onPress={() => setData({ ...data, gender: 'Female' })} color="#007bff" />
                                    <Text style={[styles.radioText, data.gender === 'Female' && styles.radioTextActive]}>Female</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="business-outline" size={18} color="#007bff" />
                                <Text style={styles.label}>Department</Text>
                            </View>
                            <Dropdown 
                                style={styles.modernDropdown}
                                containerStyle={styles.dropdownContainer}
                                data={depts}
                                maxHeight={250}
                                labelField="label"
                                valueField="value"
                                placeholder="Select your department"
                                placeholderStyle={{ color: '#999', fontSize: 15 }}
                                selectedTextStyle={{ color: '#333', fontSize: 15 }}
                                onChange={item => setData({ ...data, dept: item.value })}
                                value={data.dept}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="chatbubble-ellipses-outline" size={18} color="#007bff" />
                                <Text style={styles.label}>Additional Comments</Text>
                            </View>
                            <TextInput 
                                style={styles.modernComment}
                                multiline
                                value={data.comment}
                                onChangeText={(text) => setData({ ...data, comment: text })}
                                placeholder='Type your message here...'
                                placeholderTextColor="#999"
                            />
                        </View>
                        <View style={styles.switchCard}>
                            <View style={styles.switchTextCol}>
                                <Text style={styles.switchLabel}>Terms & Conditions</Text>
                                <Text style={styles.switchSubLabel}>Do you agree to our policy?</Text>
                            </View>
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
    
    glassCard: { width: '90%', backgroundColor: 'rgba(255, 255, 255, 0.65)', borderRadius: 30, padding: 25, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.9)', shadowColor: '#0055a4', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 5 },
    
    displayCard: { backgroundColor: 'rgba(255, 255, 255, 0.8)', borderRadius: 20, padding: 20, marginBottom: 30, borderWidth: 1, borderColor: '#FFF', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 8 },
    summaryHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderBottomWidth: 1, borderBottomColor: '#e1f0ff', paddingBottom: 8 },
    summaryTitle: { fontSize: 16, fontWeight: 'bold', color: '#007bff', marginLeft: 8 },
    displayText: { fontSize: 14, color: '#555', marginBottom: 6 },
    boldBlue: { fontWeight: 'bold', color: '#003366' },
    
    inputGroup: { marginBottom: 22 },
    labelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, paddingLeft: 4 },
    label: { fontSize: 15, color: '#003366', fontWeight: 'bold', marginLeft: 6 },
    modernInput: { height: 55, backgroundColor: 'rgba(255, 255, 255, 0.8)', borderWidth: 1, borderColor: '#FFF', borderRadius: 18, paddingHorizontal: 20, fontSize: 16, color: '#333' },
    
    radioRow: { flexDirection: 'row', justifyContent: 'space-between' },
    radioBox: { flexDirection: 'row', alignItems: 'center', width: '48%', backgroundColor: 'rgba(255, 255, 255, 0.6)', borderWidth: 1, borderColor: '#FFF', borderRadius: 18, padding: 8 },
    radioBoxActive: { backgroundColor: '#FFF', borderColor: '#bce3ff', shadowColor: '#0055a4', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
    radioText: { fontSize: 15, color: '#666', fontWeight: '500' },
    radioTextActive: { color: '#007bff', fontWeight: 'bold' },
    
    modernDropdown: { height: 55, backgroundColor: 'rgba(255, 255, 255, 0.8)', borderWidth: 1, borderColor: '#FFF', borderRadius: 18, paddingHorizontal: 20 },
    dropdownContainer: { borderRadius: 15, borderColor: '#e1f0ff', overflow: 'hidden' },
    
    modernComment: { height: 110, backgroundColor: 'rgba(255, 255, 255, 0.8)', borderWidth: 1, borderColor: '#FFF', borderRadius: 18, paddingHorizontal: 20, paddingTop: 18, fontSize: 16, textAlignVertical: 'top' },
    
    switchCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.8)', padding: 18, borderRadius: 20, borderWidth: 1, borderColor: '#FFF', marginTop: 10 },
    switchTextCol: { flex: 1 },
    switchLabel: { fontSize: 16, color: '#003366', fontWeight: 'bold' },
    switchSubLabel: { fontSize: 12, color: '#888', marginTop: 2 },
    
    bottomTabBar: { position: 'absolute', bottom: 35, flexDirection: 'row', width: width * 0.9, backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: 50, paddingVertical: 10, justifyContent: 'space-around', alignItems: 'center', borderWidth: 1, borderColor: '#FFF', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 8 },
    tabItem: { alignItems: 'center', justifyContent: 'center', width: 70 },
    activeIconBg: { backgroundColor: '#e1f0ff', padding: 8, borderRadius: 15, marginBottom: 2 },
    tabText: { fontSize: 12, color: '#666', marginTop: 4, fontWeight: '500' },
    activeTabText: { color: '#007bff', fontWeight: 'bold' },
});