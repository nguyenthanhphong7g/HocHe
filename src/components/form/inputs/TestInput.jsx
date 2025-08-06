export default function TextInput({ lable, value, name, onChange }) {
    return (
        <div>
            <label>{lable}</label>
            <input type="text"
                value={value}
                onChange={onChange}
                name={name} />
        </div>
    )
}