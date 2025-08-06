import React from 'react'


const PageThree = () => {
  return (
    <>
    <div>
      <h1 style={styles.h1}>Tell us More</h1>    
      <p style={styles.p1}>Help us customize your experience

</p>
    </div>
    <div>
        <Text style={styles.que}>What is your due date?</Text>
        <TextInput style={styles.ans} placeholder='Enter Something'  />
        {/* Input field for due date would go here */}

        <Text style={styles.que}>Location</Text>
        <TextInput style={styles.ans} placeholder='Enter Something'  />
    </div>
    {/* <Footer /> */}
    </>
  )
}

export default PageThree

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
    que: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
        marginLeft: 20,
    },
    ans: {
        fontSize: 16,
        color: '#666',
        marginHorizontal: 20,
        marginTop: 3,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        backgroundColor: '#f9f9f9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        marginBottom: 20,
        width: '90%',
        alignSelf: 'center',
        height: 50,
        textAlignVertical: 'top', // For multiline input
        lineHeight: 24,
        fontFamily: 'Arial', // Adjust font family as needed
        fontWeight: 'normal', // Ensure normal font weight
    },
})