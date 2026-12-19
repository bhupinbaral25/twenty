import { gql } from '@apollo/client';

export const CREATE_CALL_LOG = gql`
  mutation CreateCallLog($personId: ID!, $staffId: ID!) {
    createCallLog(data: {
      calledAt: "${new Date().toISOString()}"
      transcriptionStatus: "PENDING"
      person: { connect: { id: $personId } }
      assignedMember: { connect: { id: $staffId } }
    }) {
      id
    }
  }
`;

export const UPDATE_CALL_LOG = gql`
  mutation UpdateCallLog($id: ID!, $data: CallLogUpdateInput!) {
    updateCallLog(id: $id, data: $data) {
      id
      outcome
      notes
      durationSeconds
      recordingUrl
      transcription
      transcriptionStatus
    }
  }
`;

export const GET_CALL_LOGS_FOR_PERSON = gql`
  query GetCallLogsForPerson($personId: ID!) {
    callLogs(
      filter: { person: { id: { eq: $personId } } }
      orderBy: { calledAt: DescNullsLast }
    ) {
      edges {
        node {
          id
          calledAt
          outcome
          notes
          durationSeconds
          recordingUrl
          transcription
          transcriptionStatus
          assignedMember { name { firstName lastName } }
        }
      }
    }
  }
`;
