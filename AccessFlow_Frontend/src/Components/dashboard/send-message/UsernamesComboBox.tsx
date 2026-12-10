//[MOST IMP] STEP 90: NOW CREATING A SENDING-MESSAGE FOLDER THEN CREATE A NEW PAGE FOR SENDING MESSAGE:

import { useState } from "react";
import { Controller, type Control } from "react-hook-form";

//CREATE A INTERFACE WITH PROPS:
interface IProps {
  usernames: string[];
  control: Control<any, any>; //ACCESSING THE CONTROL USILNG REACT HOOK FORM.
  name: string;
  error?: string;
}

//NOW DESTRUCTURE THE INHERITANCE PROPERTY INTO THE COMPONENT AND USE IT:
const UsernamesComboBox = ({ usernames, control, name, error }: IProps) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [showComboBox, setShowComboBox] = useState<boolean>(false);

  const renderTopRow = () => {
    if (error) {
      return <span className="text-red-700 font-semibold my-1 mx-1 py-1 px-1 text-2xl">{error}</span>;
    }
    return <label className="font-semibold my-1 mx-1 py-1 px-1 text-2xl">To</label>
  };


  //NOW I WNAT TO CREATE A LIST OF USER, WHEREEVER WE WANT TO SEND THE DATA, HERE WE CHECK IF THE INPUTVALUE IS THERE, INUTVALUE ELSE RETURN THE ARRAYS OF USERNAMES.
  const userNameToShow = inputValue
    ? usernames.filter((q) => q.includes(inputValue))
    : usernames;

  const dynamicClassNames = error
    ? "border-red-500 rounded-lg"
    : "border-[#754eb477]";

  return (
    <div>
      {renderTopRow()}
      <Controller
        name={name}
        control={control}
        render={
          ({ field }) => (
          <>
            <input
              type="text"
              autoComplete="off"
              className={`${dynamicClassNames} border-2 my-1 mx-1`}
              value={inputValue}
              onChange={(event) => {
                if (!showComboBox) {
                  setShowComboBox(true);
                }
                let { value } = event.target;
                setInputValue(value); //THE VALUE WE SET FOR SENDING THE TEXT
                field.onChange(value);
                if (usernames.includes(value)) {
                  setShowComboBox(false);
                }
              }}
              onFocus={() => setShowComboBox(true)}
            />



            {/* AFTER THE INPUT, WE NEED TO RENDER SHOWCOMBOBOX:  */}
            {showComboBox && userNameToShow.length > 0 ? (
              <div className="relative">
                <div className="absolute p-2 left-0 top-0 right-0 ">
                  {
                    // HERE I NEED TO SHOW THE USERNAME:
                    userNameToShow.map((item, index) => (
                      <div
                        key={index}
                        className="cursor-pointer font-semibold bg-white rounded-lg p-1 m-2"
                        onClick={() => {
                          setInputValue(item);
                          setShowComboBox(false);
                          field.onChange(item);
                        }}
                      >
                        {item}
                      </div>
                    ))
                  }
                </div>
              </div>
            ) : null}
            ;
          </>
        )}
      />
    </div>
  );
};

export default UsernamesComboBox;
