import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input';
import { Member } from '../../libs/dto/member/member';

@Resolver()
export class MemberResolver {
  constructor(private readonly memberService: MemberService) { }

  @Mutation(() => Member) // Mutation qaytaryapgan qiymat ham Member nomli dto.
  public async signup(@Args('input') input: MemberInput): Promise<Member> {
    // Qaytarilyapgan qiymat Member nomli dto. 
    // input: MemberInput esa kiryapgan qiymat 'MemberInput' nomli "dto"ga mosmi tekshiradi.
    console.log('Mutation: signup');
    return this.memberService.signup(input);
  }

  @Mutation(() => Member)
  public async login(@Args('input') input: LoginInput): Promise<Member> { // Qaytarilyapgan qiymat Member nomli dto
    console.log('Mutation: login');
    return this.memberService.login(input);
  }

  // Authenticated
  @Mutation(() => String)
  public async updateMember(): Promise<string> {
    console.log('Mutation: updateMember');
    return this.memberService.updateMember();
  }

  @Query(() => String)
  public async getMember(): Promise<string> {
    console.log('Query: getMember');
    return this.memberService.getMember();
  }

  /** ADMIN **/

  // Authorization: ADMIN
  @Mutation(() => String)
  public async getAllMembersByAdmin(): Promise<string> {
    return this.memberService.getAllMembersByAdmin();
  }

  // Authorization: ADMIN
  @Mutation(() => String)
  public async updateMemberByAdmin(): Promise<string> {
    console.log('Mutation: updateMemberByAdmin');
    return this.memberService.updateMemberByAdmin();
  }
}
