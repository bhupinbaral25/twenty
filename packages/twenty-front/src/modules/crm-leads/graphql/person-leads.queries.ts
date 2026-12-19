import { gql } from '@apollo/client';

export const GET_FOLLOW_UP_ALERTS = gql`
  query GetFollowUpAlerts($today: DateTime!, $tomorrow: DateTime!) {
    people(
      filter: {
        followUpStatus: { neq: "COMPLETED" }
        followUpDate: { lte: $tomorrow }
      }
      orderBy: { followUpDate: AscNullsFirst }
    ) {
      totalCount
      edges {
        node {
          id
          name { firstName lastName }
          phones { primaryPhoneNumber }
          followUpDate
          followUpStatus
          leadQuality
          leadStage
          assignedTo { name { firstName lastName } }
          callLogs(orderBy: { calledAt: DescNullsLast }, first: 1) {
            edges { node { outcome calledAt } }
          }
        }
      }
    }
  }
`;

export const GET_PIPELINE_STATS = gql`
  query GetPipelineStats {
    people(filter: { leadStage: { is: NOT_NULL } }) {
      edges {
        node {
          id
          leadStage
          leadQuality
          leadStageChangedAt
          createdAt
        }
      }
    }
  }
`;

export const GET_LEAD_SOURCE_STATS = gql`
  query GetLeadSourceStats {
    leadSources {
      edges {
        node {
          id
          platform
          createdAt
        }
      }
    }
  }
`;

export const SET_FOLLOW_UP = gql`
  mutation SetFollowUp($personId: ID!, $date: DateTime!) {
    updatePerson(id: $personId, data: {
      followUpDate: $date
      followUpStatus: "SCHEDULED"
    }) {
      id
      followUpDate
      followUpStatus
    }
  }
`;

export const UPDATE_LEAD_STAGE = gql`
  mutation UpdateLeadStage($personId: ID!, $stage: String!) {
    updatePerson(id: $personId, data: { leadStage: $stage }) {
      id
      leadStage
    }
  }
`;
