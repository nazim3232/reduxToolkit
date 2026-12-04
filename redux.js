import { createStore, applyMiddleware } from "redux";
import logger from "redux-logger";
import {thunk} from "redux-thunk"; 

const store = createStore(reducer, applyMiddleware(logger.default, thunk.default));

const history = [];

 function getUsser()
{
    return async ()=>{
        const {data } = await axios.get(`This is the motherfucker url/${id}`);
        dispatch({type:"init", payload:data.user})
    }
}

function reducer(state = { ammount: 1 }, action) {
  if (action.type === "increment") {
    return { ...state, ammount: state.ammount + 1 };
  } else if (action.type === "decrement") {
    return { ...state, ammount: state.ammount - 1 };
  } else if (action.type === "reset") {
    return { ...state, ammount: 0 };
  } else if (action.type === "incrementByAmmount") {
    return { ...state, ammount: state.ammount + action.payload };
  }

  return state;
}

console.log(store.getState());

store.subscribe(() => {
  history.push(store.getState());
  console.log(history);
  history.forEach((x) =>
    console.log(`This is the value of x: ${x.ammount}`)
  );
});

store.dispatch({ type: "increment" });
store.dispatch({ type: "decrement" });
store.dispatch({ type: "reset" });
store.dispatch({ type: "incrementByAmmount", payload: 90 });

//this is the name for the user and not the name of the another junior in here .
//{name :"Nazim Chowdhury", age : 23, gender:"male"}


store.dispatch(getUsser(9));
