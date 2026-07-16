import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

function Arith() {
    const [x, setX] = useState("");
    const [y, setY] = useState("");
    const [result, setResult] = useState("0");

    return (
        <View style={styles.container}>
            <View style={styles.bgCircle1} />
            <View style={styles.bgCircle2} />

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
                            placeholderTextColor="#ccc"
                        />
                    </View>
                    
                    <View style={styles.inputWrapper}>
                        <Text style={styles.inputLabel}>Y</Text>
                        <TextInput 
                            style={styles.textInput}
                            value={y}
                            onChangeText={setY}
                            keyboardType="numeric"
                            placeholder="0"
                            placeholderTextColor="#ccc"
                        />
                    </View>
                </View>

                <View style={styles.buttonPack}>
                    <TouchableOpacity 
                        style={[styles.actionBtn, styles.btnPink]} 
                        onPress={() => setResult(String(Number(x) + Number(y)))}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.btnText}>+</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.actionBtn, styles.btnLavender]} 
                        onPress={() => setResult(String(Number(x) - Number(y)))}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.btnText}>-</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity 
                    style={styles.resetBtn} 
                    onPress={() => { setResult("0"); setX(""); setY(""); }}
                    activeOpacity={0.6}
                >
                    <Text style={styles.resetBtnText}>Reset</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
export default Arith;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d5f5ff', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgCircle1: {
    position: 'absolute',
    top: '15%',
    left: '-10%',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#FADADD', 
  },
  bgCircle2: {
    position: 'absolute',
    bottom: '15%',
    right: '-10%',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#E6E6FA', 
  },
  glassCard: {
    width: '85%',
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
  },
  resultBox: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#FFE4E1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  resultLabel: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 5,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  resultValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF69B4', 
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  inputWrapper: {
    width: '46%',
  },
  inputLabel: {
    fontSize: 16,
    color: '#888',
    fontWeight: 'bold',
    marginBottom: 8,
    paddingLeft: 5,
  },
  textInput: {
    height: 50,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#F0D0D6',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  buttonPack: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  actionBtn: {
    width: '46%',
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  btnPink: {
    backgroundColor: '#FFB6C1',
  },
  btnLavender: {
    backgroundColor: '#DDA0DD',
  },
  btnText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  resetBtn: {
    height: 50,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#FFC0CB',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetBtnText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF69B4',
  }
});