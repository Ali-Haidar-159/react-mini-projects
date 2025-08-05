import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export let fetchData = createAsyncThunk("user-management/fetchData" , function(){

    return fetch("https://jsonplaceholder.typicode.com/users" , {
        method : "GET"
    })
    .then(function(r1){
        if(r1.ok)
        {
            return r1.json() ;
        }
        else
        {
            throw new Error ("Something Wrong") ;
        }
    })
    .then(function(r2){
        return r2 ;
    })
    .catch(function(err){
        throw err;
    });

}) ;


export let userHandlerReducer = createAsyncThunk("user-management/userHandlerReducer" , function(id){

    return fetch(`https://jsonplaceholder.typicode.com/users/${id}` , {
        method : "GET"
    })
    .then(function(r1){
        if(r1.ok)
        {
            return r1.json() ;
        }
        else
        {
            throw new Error ("Something Wrong") ;
        }
    })
    .then(function(r2){
        return r2 ;
    })
    .catch(function(err){
        throw err
    });

}) ;

export let fetchDataFromMyAPI = createAsyncThunk("user-management/fetchDataFromMyAPI" , function(){

    return fetch("http://localhost:3001/skills" , {
        method : "GET"
    })
    .then(function(r1){
        if(r1.ok)
        {
            return r1.json() ;
        }
        else
        {
            throw new Error ("Something Wrong") ;
        }
    })
    .then(function(r2){
        return r2 ;
    })
    .catch(function(err){
        throw err
    });

})


export let deleteDataFromMyAPI = createAsyncThunk("user-management/deleteDataFromMyAPI" , function(id){


    return fetch(`http://localhost:3001/skills/${id}` , {
        method : "DELETE" ,
    })
    .then(function(r1){

        if(r1.ok)
        {
            return r1.json()
        }
        else
        {
            throw new Error("Something is wrong") ;
        }

    })
    .then(function(){
        return id ;
    })
    .catch(function(err){
        throw err  ;
    })


})

export let userSlice = createSlice({

    name : "user-management" ,
    initialState : {
        users : [] , 
        skills : [] ,
        singleUser : {} ,
        isLoading : false ,
        error : null
    } ,
    extraReducers : function(builder){

        builder.addCase(fetchData.pending , function(state){
            state.isLoading = true 
        }) ;

        builder.addCase(fetchData.fulfilled , function(state,action){
            state.isLoading = false ,
            state.users = action.payload  
        }) ;

        builder.addCase(fetchData.rejected , function(state,action){
            state.isLoading = false ,
            state.error = action.payload
        }) ;

        // --------------------------------------

        builder.addCase(userHandlerReducer.pending , function(state){
            state.isLoading = true 
        }) ;

        builder.addCase(userHandlerReducer.fulfilled , function(state,action){
            state.isLoading = false ;
            state.singleUser = action.payload
            
        }) ;

        builder.addCase(userHandlerReducer.rejected , function(state,action){
            state.error = action.error.message;
        }) ;


        // -------------------------------------------------

        builder.addCase(fetchDataFromMyAPI.pending , function(presentState){
            presentState.isLoading = true ;
        }) ;
        builder.addCase(fetchDataFromMyAPI.fulfilled , function(presentState , action){
            presentState.isLoading = false ;
            presentState.skills = action.payload ;
        }) ;
        builder.addCase(fetchDataFromMyAPI.rejected , function(presentState,action){
            presentState.error = action.payload ;
        }) ;

        // ---------------------------------------------------------

        builder.addCase(deleteDataFromMyAPI.pending , function(presentState){

            presentState.isLoading = true ;

        }) ;

        builder.addCase(deleteDataFromMyAPI.fulfilled , function(presentState,action){

            presentState.isLoading = false ; 

            presentState.skills = presentState.skills.filter(function(item){
                return item.id !== action.payload ;
            });

        });

    }

}) ;

export default userSlice.reducer ;