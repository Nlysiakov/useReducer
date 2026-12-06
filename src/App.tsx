import { useEffect, useReducer, useMemo } from 'react';
import './App.css';
import type { IUser } from './types';

type TState={
    users: IUser[],
    error: string | null,
    query: string,
    queryDeb: string,
    loading: boolean
}

type TAction= 
  | { type: 'SET_QUERY'; payload: string }
  | {type: "SET_DEBOUNCED"; payload: string}
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: IUser[] }
  | { type: 'FETCH_ERROR'; payload: string };

const initialState:TState={
    users: [],
    error: null,
    query: "",
    queryDeb: "",
    loading: false
}


function reducer(state: TState, action: TAction){
    switch(action.type){
        case "SET_QUERY":
            return{...state, query: action.payload}

        case "SET_DEBOUNCED": 
            return{...state, queryDeb: action.payload}

        case "FETCH_START":
            return{...state, loading:true, error: null}
        
        case "FETCH_SUCCESS":
            return{...state, loading: false, users: action.payload, error: null}

        case "FETCH_ERROR":
            return{...state, loading: false, error: action.payload}
        default:
            return state
        }
}

const App = () => {

    const [state, dispatch]=useReducer(reducer, initialState)

    
    
    useEffect(()=>{

        if(!state.query){
            dispatch({type: "FETCH_SUCCESS", payload: []})
            return
        }

        const fetchFunc = async () => {
            dispatch({type: "FETCH_START"})
            try{
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/users?username=${state.query}`
                );
                if(!response.ok){
                    throw new Error("HTTP error")
                } 
                const resJson:IUser[] = await response.json();
                dispatch({type: "FETCH_SUCCESS", payload: resJson})
                console.log(resJson[0]);
            }catch(err){
                dispatch({
                    type: "FETCH_ERROR",
                    payload: err instanceof Error ? err.message : 'Unknown error'
                })
            }
        }

            const debounce=setTimeout(()=>{
                dispatch({type: "SET_DEBOUNCED", payload: state.query})
                fetchFunc()
            },400)
            return ()=> clearTimeout(debounce)

        }, [state.query])


    const filteredUsers=useMemo(()=>{
        if(!state.queryDeb) return []
        return state.users.filter((i)=>i.username.toLowerCase()===state.queryDeb.toLowerCase())
    },[state.users, state.queryDeb])
    
    
    const currentUser=filteredUsers[0] ?? null

    return (
        <div className="card">
            <input type="search" value={state.query} onChange={(e) =>dispatch({type: "SET_QUERY", payload: e.target.value})}/>
            {currentUser ? (
                <div>
                    <h3>{currentUser.name}</h3>
                    <h3>{currentUser.username}</h3>
                    <h3>{currentUser.email}</h3>
                </div>
            ) : (
                ((!state.loading && !state.error)&&<p>"No user found"</p>)
            )}
            {state.loading && (<p>Loading...</p>)}
            {state.error && (<p>Error!</p>)}
        </div>
    );
};

export default App;
