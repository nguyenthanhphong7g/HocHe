export default function TextInput({ lable, value, name, onChange, options = [] }) {
    return (
        <div>
            <label> Gender:</label>
            <select name={name} onChange={onChange} value={value}>
                {options.map((option) => )}
            </select>
        </div>
    )
}