//STEP 64: NOW CREATING A DYNAMIC BUTTON COMPONENT, THAT TAKES VARIOUS VARINET AND CLASSES. 
//FOR THAT , FIRST WE NEED TO CREATE AN INTERFACE, THAT CONTAINS THE PROPS FOR BUTTONS: 

interface IProps{
    varient: 'primary' | 'secondary' | 'danger' | 'light';
    type: 'submit' | 'button';
    label: string;
    onClick: ()=>void;
    loading?: boolean;
    disabled?: boolean;
}

/*The interface defines the rules for the properties that the Button component accepts.
Property	Purpose
varient  	Determines the button's appearance.
type    	Determines whether it is a submit or normal button. 
label   	Text displayed on the button.
onClick	    Function executed when clicked.
loading 	Determines whether to show a loading spinner.
disabled	Determines whether the button can be clicked.*/

//ONCE DEFINE THE PROPERTIES, NOW DEFINING THE BUTTON COMPONENT, FOR DESIGING DYNAMIC BUTTONS: 


const Button = ({varient, type, label, onClick, loading, disabled} : IProps)=>
{
 //DESIGN THE CLASS: 
 const primaryClasses = ' text-white bg-[#754eb4] border-[#754eb4] hover: shadow-[0_0_5px_5px_[#754eb4] cursor-pointer';

 const secondaryClasses = ' text-white bg-[#0183FD] border-amber-400 hover: shadow-[0_0_5px_5px_#fbbe2465] cursor-pointer';

 const dangerClasses = ' text-white bg-[#AE899A] border-[#AE899A] hover:shadow-[0_0_5px_5px_#ae899a70] cursor-pointer';

 const lightClasses = ' text-[#754eb4] border-[#754eb4] hover:shadow-[0_0_5px_5px_#754eb44c] cursor-pointer';

 const classNameCreator = ():string=>
 {
    let finalClassName = 'flex justify-center items-center outline-none duration-300 h-10 text-sm font-semibold px-2 rounded-2xl border';

    if(varient === 'primary')
    {
        finalClassName += primaryClasses;
    }
    else if(varient === 'secondary')
    {
        finalClassName += secondaryClasses;
    }
    else if(varient === 'danger')
    {
        finalClassName += dangerClasses;
    }
    else if(varient === 'light')
    {
        finalClassName += lightClasses;
    }

    finalClassName += ' disabled: shadow-none disabled:bg-gray-300 disabled:border-gray-300';
    return finalClassName;
 }

 //CREATING A  LOADING ICON CREATOR: 
 const loadingIconCreator = ()=>
 {
    return <div className="w-6 h-6 rounded-full animate-spin border-2 border-gray-400 border-t-gray-800"></div>
 };



 return (
    <button type= {type} onClick={onClick} className={`${classNameCreator()} w-[100] mx-1 px-1`} disabled={disabled}>
          {loading ? loadingIconCreator() : label}
    </button>
 )
}

export default Button;
