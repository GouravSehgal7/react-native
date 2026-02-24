import gql from "graphql-tag";



export const REGISTER_USER=gql`
    mutation register($username: String!, $emailid: String!, $password: String!){
        register(username: $username, emailid: $emailid, password: $password) {
            token
        }
    }
    
`;


export const LOGIN_USER = gql`
  mutation LoginUser($emailid: String!, $password: String!) {
    login(emailid: $emailid, password: $password) {
      token
    }
  }
`;