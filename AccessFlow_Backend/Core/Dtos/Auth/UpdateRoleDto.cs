using System.ComponentModel.DataAnnotations;

namespace UserManagementSystem.Core.Dtos.Auth
{
    //STEP 15: HERE I WANT TO UPDATE ROLE, S0 WE CREATE AN UPDATEROLEDTO: 
    public class UpdateRoleDto
    {
        [Required(ErrorMessage ="UserName is Required")]
        public string UserName { get; set; }

        //I WANT TO RECEIVE THE ROLE, FORM ENUM, SO HERE FIRST WE CREATE AN ENUM THAN USED THE ROLE WITH THAT: 
        public RoleType NewRole { get; set; }

    }
}

//AN ENUMERATION IS A VALUE TYPE VARIABLE, THAT ARE USED TO STORE A CONSTANT NAMED VALUES. BY DEFUALT IT ASSIGN INT VALUES TO NAMED VALUES THAT STARTS FORM 0,1,,,BUT WE CAN ALSO ASSING IT WIHT OUR OWN NUMEBR EXPLICITLY. 
public enum RoleType
{
    ADMIN,
    MANAGER,
    USER,
};