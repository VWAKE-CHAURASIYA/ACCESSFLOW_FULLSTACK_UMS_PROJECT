namespace UserManagementSystem.Core.Entities
{
    //STEP 4: CREATING ANOHTER CLASS 'BASE ENTITY' THAT CAN BE INHERITED FROM MULTIPLE CLASSES TO USE ITS PROPERTIES: 
    public class BaseEntity<TID>  
    {
        public TID Id { get; set; } // IT IS NOT A GOOD IDEA TO ASSING WITH LONG, AS WE NEED TO USE IT IN DIFFERNET CLASSES, SO SOMETIMES, IT AMY BE LONG TYPE, SOMETIME, IT MAY BE 'GUID' SO ITS BETTER TO PERFORM WITH GENERICS.
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public DateTime UpdatedAt { get; set; } = DateTime.Now;

        public bool IsActive { get; set; } = true;

        public bool IsDeleted { get; set; } = false;
    }
}
