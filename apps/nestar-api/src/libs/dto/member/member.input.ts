import { Field, InputType, Int } from '@nestjs/graphql';
import { IsIn, IsNotEmpty, IsOptional, Length, Min } from 'class-validator';
import { MemberAuthType, MemberStatus, MemberType } from '../../enums/member.enum';
import { Direction } from '../../enums/common.enum';
import { availableAgentSorts, availableMemberSorts } from '../../config';


//  BU FILE 	Kiruvchi ma’lumotlar strukturasini belgilaydi

@InputType()    // Bu frontenddan backendga kiradigan ma'lumotlar uchun
export class MemberInput {
  @IsNotEmpty()      // // Pipe shu qoidalarni o’qiydi. 
  @Length(3, 12)
  @Field(() => String)  // @Field(...) GraphQL schema'dagi field va uning ma’lumot turini belgilovchi decorator.
  memberNick: string;

  @IsNotEmpty()
  @Length(5, 12)
  @Field(() => String)
  memberPassword: string;

  @IsNotEmpty()
  @Field(() => String)
  memberPhone: string;

  @IsOptional()
  @Field(() => MemberType, { nullable: true })  // Bo'lmasligi ham mumkin. 
  memberType?: MemberType;

  @IsOptional()
  @Field(() => MemberAuthType, { nullable: true })
  memberAuthType?: MemberAuthType;
}

@InputType()
export class LoginInput {  // Login bolayotganda inputga qanday ma'lumotlar oladi..
  @IsNotEmpty()
  @Length(3, 12)
  @Field(() => String)
  memberNick: string;

  @IsNotEmpty()
  @Length(5, 12)
  @Field(() => String)
  memberPassword: string;
}

@InputType()
class AISearch {
  @IsNotEmpty()
  @Field(() => String, { nullable: true })
  text?: string;
}

@InputType()
export class AgentsInquiry {
  @IsNotEmpty()
  @Min(1)
  @Field(() => Int) // Int =>Faqat butun son && number => Butun va kasr son ya'ni 1.5, 25.7, 100
  page: number;

  @IsNotEmpty()
  @Min(1)
  @Field(() => Int) // nega ikkita type ==> GraphQL type
  limit: number; // nega ikkita type ==> TypeScript type

  @IsOptional()
  @IsIn(availableAgentSorts)   // config.ts fileda yozib buyerda qisqa qilib ishlatdik
  @Field(() => String, { nullable: true })
  sort?: string;

  @IsOptional()
  @Field(() => Direction, { nullable: true })
  direction?: Direction;

  @IsNotEmpty()
  @Field(() => AISearch)
  search: AISearch;
}

@InputType()
class MISearch {
  @IsOptional()
  @Field(() => MemberStatus, { nullable: true })
  memberStatus?: MemberStatus;

  @IsOptional()
  @Field(() => MemberType, { nullable: true })
  memberType?: MemberType;

  @IsOptional()
  @Field(() => String, { nullable: true })
  text?: string;
}

@InputType()
export class MembersInquiry {
  @IsNotEmpty()
  @Min(1)
  @Field(() => Int)
  page: number;

  @IsNotEmpty()
  @Min(1)
  @Field(() => Int)
  limit: number;

  @IsOptional()
  @IsIn(availableMemberSorts)  // config.ts fileda yozib buyerda qisqa qilib ishlatdik
  @Field(() => String, { nullable: true })
  sort?: string;

  @IsOptional()
  @Field(() => Direction, { nullable: true })
  direction?: Direction;

  @IsNotEmpty()
  @Field(() => MISearch)
  search: MISearch;
}