using System.ComponentModel.DataAnnotations;

namespace UserManagementSystem.Core.Dtos.Auth
{
    //STEP 10: NOW CREATED A FOLDER LIKE, AUTH, GENERAL, MESSAGE AND LOG. INSIDE AUTH WE CREATED THIS FILE AS LOGINDTO. 
    public class LoginDto
    {
        [Required(ErrorMessage ="UserName is Required")]
        public string UserName { get; set; }

        [Required(ErrorMessage ="Password is Required")]
        public string Password { get; set; }

    }
}
