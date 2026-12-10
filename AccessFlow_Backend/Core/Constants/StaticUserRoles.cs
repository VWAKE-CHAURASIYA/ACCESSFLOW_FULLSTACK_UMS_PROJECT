namespace UserManagementSystem.Core.Constants
{
    //STEP 20: THIS CLASS, IS USED TO AVOID THE TYPING ERRORS: [NOTE: AS WE ALREADY DONE THE CONFIGURATION FOR HANDLING JSONSTRING ENUM FOR CONSTANT VALUES]
    public class StaticUserRoles
    {
        public const string OWNER = "OWNER";
        public const string ADMIN = "ADMIN";
        public const string MANAGER = "MANAGER";
        public const string USER = "USER";

        public const string OwnerAdmin = "OWNER,ADMIN"; 
        public const string OwnerAdminManager = "OWNER,ADMIN,MANAGER"; 
        public const string OwnerAdminManagerUser = "OWNER,ADMIN,MANAGER,USER"; 
    }
}
