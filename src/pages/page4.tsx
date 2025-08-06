import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Footer from '../../components/footer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Buttons = () => {
    const [selected, setSelected] = useState([]);

    const handlePress = (item) => {
        if (selected.includes(item)) {
            setSelected(selected.filter(i => i !== item));
        } else {
            setSelected([...selected, item]);
        }
    }

    return (
        <View style={{ flexDirection: 'column', justifyContent: 'space-around', marginTop: 20 }}>
            <TouchableOpacity onPress={() => handlePress('Vegetarian')}>
                <Text style={[styles.ans, selected.includes('Vegetarian') && { backgroundColor: 'lightgreen' }]}><Icon name="silverware-fork-knife" size={15} color="black" /> Vegetarian</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handlePress('Vegan')}>
                <Text style={[styles.ans, selected.includes('Vegan') && { backgroundColor: 'lightgreen' }]}><Icon name="silverware-fork-knife" size={15} color="black" /> Vegan</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handlePress('Gluten-Free')}>
                <Text style={[styles.ans, selected.includes('Gluten-Free') && { backgroundColor: 'lightgreen' }]}><Icon name="silverware-fork-knife" size={15} color="black" /> Gluten-Free</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handlePress('Vegetarian')}>
                <Text style={[styles.ans, selected.includes('Vegetarian') && { backgroundColor: 'lightgreen' }]}><Icon name="silverware-fork-knife" size={15} color="black" /> Vegetarian</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handlePress('Vegan')}>
                <Text style={[styles.ans, selected.includes('Vegan') && { backgroundColor: 'lightgreen' }]}><Icon name="silverware-fork-knife" size={15} color="black" /> Vegan</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handlePress('Gluten-Free')}>
                <Text style={[styles.ans, selected.includes('Gluten-Free') && { backgroundColor: 'lightgreen' }]}><Icon name="silverware-fork-knife" size={15} color="black" /> Gluten-Free</Text>
            </TouchableOpacity>
        </View>
    )
}

const PageFour = () => {
  return (
    <>
    <View>
      <Text style={styles.h1}>Dietary Preferences</Text>    
      <Text style={styles.p1}>Select all that apply

</Text>
    </View>
    <View>
        <Buttons />
        {/* Input field for dietary preferences would go here */}

        {/* <Text style={styles.que}>Any allergies?</Text>
        <TextInput style={styles.ans} placeholder='Enter any allergies'  /> */}
        {/* Input field for allergies would go here */}
    </View>
   
    <Footer />
    </>
  )
}

export default PageFour

const styles = StyleSheet.create({
    h1: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 40,
    },
    p1: {
        fontSize: 14,
        color: '#555',
        textAlign: 'center',
        marginHorizontal: 20,
        marginTop: 1,
    },
    ans:{
        fontSize: 18,
        color: '#666',
        marginHorizontal: 20,
        marginTop: 10,
        padding: 13,
        borderWidth: 2,
        borderColor: '#ccc',
        borderRadius: 15,
        width: '89%',

    }
})