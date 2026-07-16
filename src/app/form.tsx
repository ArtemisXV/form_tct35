import { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Dropdown } from 'react-native-element-dropdown'; // npm i react-native-element-dropdown
import { RadioButton } from 'react-native-paper'; // npm i react-native-paper
import { SafeAreaView } from "react-native-safe-area-context"; // npm i react-native-safe-area-context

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
            <View style={styles.mainContainer}>
                {/* วงกลมตกแต่งฉากหลังสไตล์ Glassmorphism */}
                <View style={styles.bgCircle1} />
                <View style={styles.bgCircle2} />

                <ScrollView 
                    style={{ flex: 1, width: '100%' }} 
                    contentContainerStyle={styles.scrollContent} 
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.glassCard}>
                        <Text style={styles.headerTitle}>User Profile Form</Text>

                        {/* กล่องแสดงผลลัพธ์ (Summary) */}
                        <View style={styles.displayCard}>
                            <Text style={styles.displayText}><Text style={styles.boldPink}>Name:</Text> {data.name}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldPink}>Gender:</Text> {data.gender}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldPink}>Dept:</Text> {data.dept}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldPink}>Comment:</Text> {data.comment}</Text>
                            <Text style={styles.displayText}><Text style={styles.boldPink}>Agree:</Text> {data.isAgree ? 'Yes' : 'No'}</Text>
                        </View>

                        {/* ช่องกรอกชื่อ */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Name</Text>
                            <TextInput 
                                style={styles.input}
                                value={data.name}
                                onChangeText={(text) => setData({ ...data, name: text })}
                                placeholder='Enter Your Name'
                                placeholderTextColor="#ccc" 
                            />
                        </View>

                        {/* เลือกเพศ */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Gender</Text>
                            <RadioButton.Group 
                                value={data.gender}
                                onValueChange={value => setData({ ...data, gender: value })}
                            >
                                <View style={styles.radioRow}>
                                    <View style={styles.radioItem}>
                                        <RadioButton value="Male" color="#FF69B4" uncheckedColor="#F0D0D6" />
                                        <Text style={styles.radioText}>Male</Text>
                                    </View>
                                    <View style={styles.radioItem}>
                                        <RadioButton value="Female" color="#FF69B4" uncheckedColor="#F0D0D6" />
                                        <Text style={styles.radioText}>Female</Text>
                                    </View>
                                </View>
                            </RadioButton.Group>
                        </View>

                        {/* เลือกแผนก */}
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
                                placeholderStyle={{ color: '#ccc', fontSize: 15 }}
                                selectedTextStyle={{ color: '#333', fontSize: 15 }}
                                onChange={item => setData({ ...data, dept: item.value })}
                                value={data.dept}
                            />
                        </View>

                        {/* ช่องคอมเมนต์ */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Comment</Text>
                            <TextInput 
                                style={styles.comment}
                                multiline
                                value={data.comment}
                                onChangeText={(text) => setData({ ...data, comment: text })}
                                placeholder='Enter Your Comment'
                                placeholderTextColor="#ccc" 
                            />
                        </View>

                        {/* ปุ่มสวิตช์ยินยอม */}
                        <View style={styles.switchContainer}>
                            <Text style={styles.switchLabel}>Do you agree?</Text>
                            <Switch 
                                trackColor={{ true: 'rgb(255, 226, 255)', false: '#e0e0e0' }}
                                thumbColor={data.isAgree ? '#FF69B4' : '#f4f3f4'}
                                value={data.isAgree}
                                onValueChange={(value) => setData({ ...data, isAgree: value })} 
                            />
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFF0F5', 
    },
    mainContainer: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingVertical: 20,
        alignItems: 'center',
    },
    bgCircle1: {
        position: 'absolute',
        top: '5%',
        left: '-15%',
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: '#FADADD', 
    },
    bgCircle2: {
        position: 'absolute',
        bottom: '10%',
        right: '-10%',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: '#E6E6FA', 
    },
    glassCard: {
        width: '90%',
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 25,
        padding: 25,
        borderWidth: 1.5,
        borderColor: '#FFF',
        shadowColor: '#FFB6C1',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 5,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FF69B4',
        textAlign: 'center',
        marginBottom: 20,
        letterSpacing: 0.5,
    },
    displayCard: {
        backgroundColor: '#FFF',
        borderRadius: 15,
        padding: 18,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#FFE4E1',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    displayText: {
        fontSize: 15,
        color: '#555',
        marginBottom: 6,
    },
    boldPink: {
        fontWeight: 'bold',
        color: '#DDA0DD',
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        color: '#888',
        fontWeight: 'bold',
        marginBottom: 8,
        paddingLeft: 5,
    },
    input: {
        height: 50,
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#F0D0D6',
        borderRadius: 12,
        paddingHorizontal: 15,
        fontSize: 15,
        color: '#333',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    radioRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingLeft: 5,
    },
    radioItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 20,
    },
    radioText: {
        fontSize: 15,
        color: '#555',
        marginLeft: 2,
    },
    dropdown: {
        height: 50,
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#F0D0D6',
        borderRadius: 12,
        paddingHorizontal: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    dropdownContainer: {
        borderRadius: 12,
        borderColor: '#F0D0D6',
    },
    comment: {
        height: 100,
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#F0D0D6',
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingTop: 15,
        fontSize: 15,
        color: '#333',
        textAlignVertical: 'top',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#FFE4E1',
        marginTop: 5,
    },
    switchLabel: {
        fontSize: 16,
        color: '#666',
        fontWeight: '600',
    }
});