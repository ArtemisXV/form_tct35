import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
            <Text style={styles.display}>Count: {count}</Text>
            <View>
                <TouchableOpacity style={styles.button}
                        onPress={()=>setCount(count+1)}>
                    <Text style={styles.button_label}> + </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button}
                        onPress={()=>setCount(count-1)}>
                    <Text style={styles.button_label}> - </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button}
                        onPress={()=>setCount(0)}>
                    <Text style={styles.button_label}> Reset </Text>
                </TouchableOpacity>
            </View>
            <Link href="/arith" style={styles.button}>
                <Text style={styles.button_label}> Go to Arithmetic </Text>
            </Link>
        <Link href="/form" style={styles.button}>
                <Text style={styles.button_label}> Go to Form </Text>
            </Link>
        </View>
  
  );
}

const styles = StyleSheet.create({
  container: {
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#b5f9ffd0',
        padding: 10,
    },
    display: {
        backgroundColor: '#03c672',
        borderRadius: 30,
        color: 'white',
        fontSize: 32,
        padding: 20
    },
  button: {
    backgroundColor: "#cfd5ff",
    padding: 12,
    margin: 10,
    borderRadius: 15,
  },
  button_label: {
        color: 'Black',
        fontWeight: 'bold',
        fontSize: 32,
        textAlign: 'center',
    }

});
