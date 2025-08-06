
import { useState } from "react";
import './Contact.css';
import * as Yup from "yup";
import FormInput from "../../components/form/FormInput";
const Contact = () => {
    return (
        <div>
            <h1>Contact Page</h1>
            <FormInput />
        </div>
    );
}

export default Contact;