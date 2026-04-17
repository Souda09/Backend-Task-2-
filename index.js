//  Backend Assignment 2 [ Rest Api write create update delete]

let users = [] // yahn ham  ne empty array bnaya ha neachy post k ley 
app.get('/', (req,res)=>{
// res.send('server is runing on port 5000')

 res.json({
    message: "succesfully run",
    data: users,
  });
});
// Output
// 200 server is runing on port 5000


// Post
// frontend  sy data  aye ga new data save hoga jesy ham form fill  karty hn 
app.post('/create', (req,res)=>{
    console.log('req.body',req.body);
    users.push({...req.body, id: Date.now()});
     const data = {...req.body, id: Date.now()}; 

     const {email} = req.body
     res.json({
        message : "User Created successfully", 
        user: data
     })

})


// Put 
// Server  ma jo data user ka hota us ma update kartta ha 
// put ma ham params pas karty hn params hamy id nekaal k dyta ha
// req.params yah ham URL sy id nekal k dyta ha 
app.put('/edit/:id', (req,res)=>{
    // yahn pah colone params ha  like (parameter hn )
    console.log(req.params.id) // only  id neklana ha 
    const {hello} = req.params    
    const data = req.body
    res.json({
        meassage: 'user edited sucessfully ',
            ...req  // property or valve lay k hata ha  
    });
});


// Delete
// sabse pehly hamy  server pah endpoint delete ka banana ho ga 
// taak k server pah wo user ho jis ko ham delete karna chaty hn us k id k zarya sy

app.delete('/delete-user/:id',(req,res)=>{
// URL sy id nekalna 
    const userId = req.params

    // Array ma us user ko delete karna 
    // ham filter ka use karty hn taak id k ilawa baki sb delete ho jay
    users = users.filter(user => user.id  !== Number(userId))


// Response bhejna
    res.json({
        message: "User deleted successfully",
        remainingUsers: users
    });
    })