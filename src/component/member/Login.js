import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
    const navigate = useNavigate();

    const [inputs, setInputs] = useState({
        email:"",
        password:""
    });

    const [errors, setErrors] = useState({});
    const handleInput = (e) => {
        const nameInput = e.target.name;
        const value = e.target.value;
        setInputs(state => ({...state, [nameInput]:value}))
    };
  
    function handleSubmit(e){
        e.preventDefault();
        let errorsSubmit= {};
        let flag = true;

        if(inputs.email == ""){
            errorsSubmit.email = "Vui long nhap email";
            flag = false;
        }else if(!IsEmail(inputs.email)){
            errorsSubmit.email = "Email chua dung dinh dang";
            flag = false;
        }

        if(inputs.password == ""){
            errorsSubmit.password = "Vui long nhap password";
            flag = false;
        }

        if(!flag){
            setErrors(errorsSubmit);
        }else{
            const data ={
                email: inputs.email,
                password: inputs.password,
                level: 0
            }
            // console.log(data)

            axios.post("https://localhost/laravel8/laravel8/public/api/login", data)
            .then(response => {

                if(response.data.errors){
                    setErrors(response.data.errors);
                }else{
                    // console.log(response.data.Auth)
                    // - tao 1 bien true => local 
                    localStorage.setItem('auth', JSON.stringify(response.data.Auth));
                    navigate('/')
                }
            })
            .catch(function(error){
                console.log(error)
            })
        }
    }

    function renderError(){
        if(Object.keys(errors).length > 0){
            return Object.keys(errors).map((key,index) => { 
                return(
                    <li key={index}>{errors[key]}</li>
                )
            })
        }
    }

    //Xử lý email
    function IsEmail(data) {
        var regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
        // xxx@xx.xx
        return regex.test(data);
    }

    return(
        <section id="form">
            <div class="container">
                <div class="row">
                    <div class="col-sm-4 col-sm-offset-1">
                        <div class="login-form">
                            <h2>Login to your account</h2>
                            {renderError()}
                            <form onSubmit = {handleSubmit}>
                                <input type="text" placeholder="Email" name="email" onChange={handleInput}/>
                                <input type="password" placeholder="Password" name="password" onChange={handleInput}/>
                                <span>
                                    <input type="checkbox" class="checkbox" /> 
                                    Keep me signed in
                                </span>
                                <button type="submit" class="btn btn-default">Login</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
	    </section>
    )
}

export default Login;