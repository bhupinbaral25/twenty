import { gql } from '@apollo/client';

export const GET_CAMPAIGNS = gql`
  query GetCampaigns {
    campaigns(orderBy: { createdAt: DescNullsLast }, first: 20) {
      edges {
        node {
          id
          name
          status
          objective
          budgetCents
          startDate
          endDate
          campaignMetrics(orderBy: { date: DescNullsLast }, first: 1) {
            edges {
              node {
                id
                date
                impressions
                clicks
                leads
                spendCents
                costPerLeadCents
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_STAFF_METRICS = gql`
  query GetStaffMetrics {
    workspaceMembers {
      edges {
        node {
          id
          name { firstName lastName }
          assignedLeads: people(filter: { assignedToId: { is: NOT_NULL } }) {
            totalCount
          }
        }
      }
    }
  }
`;
