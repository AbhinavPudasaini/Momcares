import { StyleSheet, Text, View, TouchableHighlight } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'; // Or another icon set
import Footer from '../../components/footer';


const PageFive = () => {
  return (
    <>
    <View style={{flex: 1/3, justifyContent: 'center', alignItems: 'center',  gap: 10}}>
    <View style={styles.container}>
        <Icon name="child" size={50} color="#900" />



      

    </View>
    <Text style={styles.h1}>Welcome to MomCare</Text>
    <Text style={{fontSize: 14, color: '#555', textAlign: 'center'}}>Your journey to motherhood starts here</Text>

    </View>
    <View style={{flex: 1/3,flexDirection:"column", justifyContent: 'center', alignItems: 'center', gap: 10}}>
    <Text style = {styles.iam}>I am a..</Text>

{/* this should highlight on touch */}
    <TouchableHighlight style={styles.b1} underlayColor="#FBC8D9" onPress={() => {}}>
      <Text style={{color: '#333'}}>New Mom</Text>
    </TouchableHighlight>
    <TouchableHighlight style={styles.b2} underlayColor="#E0E0E0" onPress={() => {}}>
      <Text style={{color: '#333'}}>Experienced Mom</Text>
    </TouchableHighlight>

    

    </View>
    <Footer />
    </>
    
  )
}

export default PageFive

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FDDDE7',
        width:100,
        height:100,
        borderRadius: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        
    },
    h1: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginTop: 10,
    },
    iam: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 14,
        marginTop: -20,
    },
    b1: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        opacity: 0.6,
        borderRadius: 5,
        width: '80%',
        alignItems: 'center',
        marginVertical: 5,
        borderColor: '#FF637E',
        borderWidth: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        
    },
    b2: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        opacity: 0.6,
        borderRadius: 5,
        width: '80%',
        alignItems: 'center',
        marginVertical: 5,
        borderColor: '#82EFC5',
        borderWidth: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
})