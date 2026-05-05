import React, { useState } from "react";
import axios from "axios";

function Register() {
    const [inputs, setInputs] = useState({
        name:"",
        email:"",
        password:"",
        phone:"",
        address:"",
        level: ""
    })

    const [errors, setErrors] = useState({})
    const [avatar, setAvatar] = useState({})
    const [getFile, setFile] = useState("")

    const handleInput = (e) => {
        const nameInput = e.target.name;
        const value = e.target.value;
        setInputs(state => ({...state, [nameInput]:value}))
    }

    function handleSubmit(e){
        e.preventDefault();
        let errorsSubmit= {};
        let flag = true;

        if(inputs.name == ""){
            errorsSubmit.name = "Vui long nhap name";
            flag = false;
        }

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

        if(inputs.phone == ""){
            errorsSubmit.phone = "Vui long nhap phone";
            flag = false;
        }

        if(inputs.address == ""){
            errorsSubmit.address = "Vui long nhap address";
            flag = false;
        }


        if(getFile == ""){
            errorsSubmit.avatar = "Vui long chon avatar";
            flag = false;
        }else{
            // console.log(getFile)

            const duoi_file = ["png", "jpg", "jpeg", "PNG", "JPG"];
            const name_file = getFile[0]['name'];
            const size_file = getFile[0]['size'];
            const tach_duoi = name_file.split(".");
            // console.log(tach_duoi);

            //kiểm tra size
            if(size_file > 1024 * 1024){
                errorsSubmit.avatar = "Vui long chon file < 1MB";
                flag = false;
            }else if(!duoi_file.includes(tach_duoi[1])){
                errorsSubmit.avatar = "File khong phai hinh anh";
                flag = false;
            }
        }

        if(!flag){
            setErrors(errorsSubmit);
        }else{
            const data ={
                name: inputs.name,
                email: inputs.email,
                password: inputs.password,
                phone: inputs.phone,
                address: inputs.address,
                avatar: avatar,
                level: 0
            }
            // console.log(data)

            axios.post("https://localhost/laravel8/laravel8/public/api/register", data)
            .then(response => {
                console.log(response)
                if(response.data.errors){
                    setErrors(response.data.errors);
                }else{
                    alert("register thanh cong")
                    console.log(response)
                }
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
        return regex.test(data);
    }

    //Xử lý file ảnh
    function handleInputFile(e) {
        const file = e.target.files

      

        //send file to api server
        let reader = new FileReader();
        reader.onload = (e) => {
            setAvatar(e.target.result); //gui qua api
            setFile(file); //
        };
        reader.readAsDataURL(file[0]);
    }

    return(
        <section id="form">
            <div class="container">
                <div class="row">
                    <div class="col-sm-4 col-sm-offset-1">
                        <div class="signup-form">
                            <h2>New User Signup!</h2>
                            {renderError()}
                            <form onSubmit={handleSubmit} enctype="multipart/form-data">
                                <input type="text" name="name" placeholder="Name" onChange={handleInput}/>
                                <input type="email" name="email" placeholder="Email Address" onChange={handleInput}/>
                                <input type="password" name="password" placeholder="Password" onChange={handleInput}/>
                                <input type="text" name="phone" placeholder="Phone" onChange={handleInput}/>
                                <input type="text" name="address" placeholder="Address" onChange={handleInput}/>
                                <p>Upload your avatar here!</p>
                                <input type="file" name="avatar" onChange={handleInputFile}/>

                                <button type="submit" class="btn btn-default">Signup</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
	    </section>
    )
}

export default Register;