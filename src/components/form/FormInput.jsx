
import { useState } from "react";
import './FormInput.css';
import * as Yup from "yup";
import TextInput from "./inputs/TestInput";
import NumberInput from "./inputs/NumberInput";
import { useNavigate } from "react-router-dom";

const dataFormSchema = Yup.object().shape({
    name : Yup.string().required('Name bat buoc nhap!!!'),
    age : Yup.number().required('Bat buoc la so').positive().integer(),
    address : Yup.string(),
    gender : Yup.string().required(),

})


const FormInput = () => {
    const navigate = useNavigate();
    const [dataForm, setDataForm] = useState({
        name: '',
        age: '',
        address: '',
        gender: 'nam'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await dataFormSchema.validate(dataForm = {abortEarly: false});
            navigate('/', {state: dataForm})
        } catch (error) {
            //console.log(error, "Lỗi!!!")
            error.inner.forEach((error) => {
                console.log(error.message);
            } )
        }
    }

    const handleInputName = (e) => {
        const valueName = e.target.value;
        setDataForm(oldValue => ({...oldValue, name: valueName}));
    }

    const handleInputAge = (e) => {
        const valueAge = e.target.value;
        setDataForm(oldValue => ({...oldValue, age: valueAge}));
    }

    const handleInput = (e) => {
        const value = e.target.value;
        const keyName = e.target.name;
        setDataForm(oldValue => ({...oldValue, [keyName]: value}));
    }

    return (
        <div>
            <h1>Contact Page</h1>
            <form onSubmit={handleSubmit}>
                <TextInput label={"Name"} value= {dataForm.name} name = {"name"} onChange={handleInput}/>
                <NumberInput label={"Age"} value= {dataForm.age} name = {"age"} onChange={handleInput}/>
                <TextInput label={"Address"} value= {dataForm.address} name = {"address"} onChange={handleInput}/>
                {/* <SelectInput label={"Gender"} 
                value= {dataForm.gender} 
                name = {"gender"} onChange={handleInput}
                options = {[
                    {value : 'nam', label : 'Nam'},
                    {value : 'nu', label : 'Nu'},
                    {value : 'khac', label : 'Khac'}
                ]}/> */}
                <button>Submit</button>
            </form>
        </div>
    );
}

export default FormInput;