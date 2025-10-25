import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { envConfig } from '@config/env.config';
import { NODE_ENV_DEV } from '@shared/constants/common.constant';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { EthersModule } from './ethers/ethers.module';
import { PricesModule } from './prices/prices.module';
import { PoolsModule } from './pools/pools.module';
import { TeamMembersModule } from './team_members/team_members.module';
import { EcosystemsModule } from './ecosystems/ecosystems.module';
import { PoolDetailsModule } from './pool_details/pool_details.module';
import { TradesModule } from './trades/trades.module';
import { CuratorsModule } from './curators/curators.module';
import { ScheduleModule } from '@nestjs/schedule';
import { FeaturesModule } from './features/features.module';
import { InvestmentRoundsModule } from './investment_rounds/investment_rounds.module';
import { ProjectRequestModule } from './project_request/project_request.module';
import { CuratorRequestModule } from './curator_request/curator_request.module';
import { BugReportModule } from './bug_report/bug_report.module';

@Module({
  imports: getModules(),
})
export class AppModule {}

function getModules() {
  let modules = [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: process.env.NODE_ENV === NODE_ENV_DEV ? '.env' : undefined,
      load: [envConfig],
    }),
    DatabaseModule,
    UsersModule,
    AuthModule,
    EthersModule,
    PoolsModule,
    PricesModule,
    TeamMembersModule,
    EcosystemsModule,
    PoolDetailsModule,
    TradesModule,
    CuratorsModule,
    FeaturesModule,
    InvestmentRoundsModule,
    ProjectRequestModule,
    CuratorRequestModule,
    BugReportModule,
  ];

  if (process.env.CRONJOB_ENABLED === 'true') {
    modules = [...modules, ScheduleModule.forRoot()];
  }

  return modules;
}
