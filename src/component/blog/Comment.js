import { useState } from "react";
import axios from "axios";

function Comment(props) {
    
    const [inputs, setInputs] = useState({
        message:""
    })
    const handleInput = (e) => {
        const nameInput = e.target.name;
        const value = e.target.value;
        setInputs(state => ({...state, [nameInput]:value}))
    }
    // console.log(inputs.message);

    function renderError(){
        const checkLogin = localStorage.getItem("auth");
        if (checkLogin == null) {
            alert("vui long login");
        }else{
            if (inputs.message == ""){
                alert("vui long nhap cmt");
            }else{

                const userData = JSON.parse(localStorage["auth"]);
                const answer_array = window.location.href.split('/');
                // console.log(userData);
                // console.log(userData.id);
                // console.log(answer_array["5"]);
                

                let url = '/blog/comment/' + props.idBlog
                let accessToken = userData.user.auth_token;
                let config = { 
                    headers: { 
                    'Authorization': 'Bearer '+ accessToken,
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Accept': 'application/json'
                    } 
                };
                
                // // làm tiếp phần lấy các dữ liệu về cmt và user

                let comment = "";
                if(comment){
                    const formData = new FormData();
                        formData.append('id_blog', answer_array["5"]);
                        //tìm id blog
                        formData.append('id_user', userData.id);
                        formData.append('is_comment', 0);
                        formData.append('comment', inputs.message);
                        formData.append('image_user', userData.avatar);
                        formData.append('name_user', userData.name);
                    axios.post(url, formData, config)
                    .then(response => {
                        console.log(response)
                    })
                }

            }
        }
    }

    return(
    <div>
        <div class="replay-box">
            <div class="row">
                <div class="col-sm-12">
                    <h2>Leave a replay</h2>
                    <div class="text-area">
                        <div class="blank-arrow">
                            <label>Your Name</label>
                        </div>
                        <span>*</span>
                        <textarea name="message" rows="11" onChange={handleInput}></textarea>
                        <a class="btn btn-primary" onClick={renderError}>post comment</a>
                    </div>

                </div>
            </div>
        </div>
    </div>
    )
}

export default Comment;