//STEP 72: CREATING AN INPUT FILED. here we are creating a reusable input component using React Hook Form's Controller.

/*why are we creating this component?
Suppose, registration form has these fields:
- First Name
- Last Name
- Email
- Password
- Confirm Password
We could write five separate input elements with validation and error messages.
But imagine we also need the same inputs on your Login, Update User, and Profile pages.
we would end up repeating a lot of code.

The solution: Create one reusable component called InputField. */

import { Controller, type Control } from "react-hook-form";
// import type { BsBorder } from "react-icons/bs";

interface IProps {
  control: Control<any, any>; //Receives the control object from useForm().
  label: string; //The label displayed above the input.
  inputType: string; //Defines whether the input is text, password, email, etc.
  inputName: string; //Identifies the particular field, such as firstName or email.
  error: string; //Contains the validation error message, if one exists
}

//FIRST WE DESTRUCTURE THE INTERFACE PROPERTIES, TO USE IT IN OUR PROJECTS:
const InputField = ({
  control,
  label,
  inputType = "text",
  inputName,
  error,
}: IProps) => {
  const renderTopRow = () => {
    if (error) {
      return <span className="text-red-700 font-semibold block my-1 mx-1 text-md ">{error}</span>;
    }
    if (label) {
      return <label className="font-semibold text-black block my-1 text-md mx-1">{label}</label>;
    }
    return null;
  };

  const dynamicClassName = error
    ? "border-red-500 rounded-lg"
    : "border-[4f3a4a]";

  return (
    <div>
      {renderTopRow()}
      <Controller
        name={inputName}      //Tells React Hook Form which field this input represents.
        control={control}      //Connects the input to the form created using useForm().
        render={({ field }) => (      //This is a render function provided by Controller.React Hook Form supplies an object called field, which contains important properties: 
          <input 
            {...field}
            autoComplete="off"
            type={inputType}
            className={`${dynamicClassName} border border-black rounded-sm p-1 focus-outline-none focus:ring-2 focus:ring-blue-700 text-sm w-full text-black bg-transparent`}
          />
        )}
      />
    </div>
  ); 
};

export default InputField;
