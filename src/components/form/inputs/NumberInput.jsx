export default function NumberInput({ lable, value, name, onChange }) {
    return (
        <div>
            <label>{lable}</label>
            <input type="number"
                value={value}
                onChange={onChange}
                name={name} />
        </div>
    )
}